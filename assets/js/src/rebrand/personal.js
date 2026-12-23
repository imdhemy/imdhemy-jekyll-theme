const initializedDialogs = new WeakSet();

const navigateAlbum = (state, delta) => {
    const index = state.index + delta;
    if (index < 0 || index >= state.entries.length || index === state.index) {
        return state;
    }
    return { ...state, index };
};

const swipeDelta = (start, end) => {
    const deltaX = end.x - start.x;
    const deltaY = end.y - start.y;
    if (Math.abs(deltaX) <= 50 || Math.abs(deltaX) <= Math.abs(deltaY)) {
        return 0;
    }
    return deltaX < 0 ? 1 : -1;
};

export const init = () => {
    const section = document.querySelector('[data-personal-section]');
    const dialog = document.querySelector('[data-personal-dialog]');
    if (!section || !dialog || typeof dialog.showModal !== 'function' || initializedDialogs.has(dialog)) {
        return;
    }

    const content = dialog.querySelector('[data-personal-content]');
    const artwork = dialog.querySelector('[data-personal-artwork]');
    const detailsHost = dialog.querySelector('[data-personal-details]');
    const counter = dialog.querySelector('[data-personal-counter]');
    const heading = dialog.querySelector('#personal-dialog-title');
    const close = dialog.querySelector('[data-personal-close]');
    const previous = dialog.querySelector('[data-personal-previous]');
    const next = dialog.querySelector('[data-personal-next]');
    const position = dialog.querySelector('[data-personal-position]');
    const controls = dialog.querySelector('.rebrand-personal__controls');
    const announcement = dialog.querySelector('[data-personal-announcement]');
    if (!content || !artwork || !detailsHost || !counter || !heading || !close || !previous || !next || !position || !controls || !announcement) {
        return;
    }

    let state = { entries: [], index: 0, kind: '', trigger: null };
    let touch = null;

    const render = () => {
        const { entries, index, kind } = state;
        const entry = entries[index];
        const fragment = entry.content.cloneNode(true);
        const details = fragment.querySelector('.rebrand-personal__details');
        artwork.replaceChildren(fragment.querySelector('.rebrand-personal__artwork'));
        detailsHost.replaceChildren(details);
        details.tabIndex = 0;
        details.setAttribute('role', 'region');
        details.setAttribute('aria-label', 'Entry details');
        details.scrollTop = 0;
        previous.setAttribute('aria-disabled', String(index === 0));
        next.setAttribute('aria-disabled', String(index === entries.length - 1));
        controls.hidden = entries.length === 1;
        counter.hidden = entries.length === 1;
        position.textContent = `${index + 1} / ${entries.length}`;
        const action = kind === 'reading' ? 'read' : 'played';
        const status = entry.dataset.current === 'false'
            ? `Previously ${action}`
            : `Currently ${kind}`;
        announcement.textContent = `${position.textContent}. ${entry.dataset.title}. ${status}`;
        touch = null;
    };

    const advance = (delta) => {
        if (!dialog.open) return;
        const nextState = navigateAlbum(state, delta);
        if (nextState === state) return;
        state = nextState;
        render();
    };

    close.addEventListener('click', () => dialog.close());
    previous.addEventListener('click', () => advance(-1));
    next.addEventListener('click', () => advance(1));
    dialog.addEventListener('close', () => {
        if (dialog.open) return;
        artwork.replaceChildren();
        detailsHost.replaceChildren();
        announcement.textContent = '';
        touch = null;
        state.trigger?.focus();
    });
    dialog.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
            return;
        }
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
            || event.target.closest('input, textarea, select, a, [contenteditable]')
            || window.getSelection()
                ?.toString()) {
            return;
        }
        event.preventDefault();
        advance(event.key === 'ArrowLeft' ? -1 : 1);
    });
    dialog.addEventListener('touchstart', (event) => {
        if (event.touches.length !== 1 || !event.target.closest('.rebrand-personal__artwork')) {
            touch = null;
            return;
        }
        const point = event.touches[0];
        touch = { identifier: point.identifier, x: point.clientX, y: point.clientY };
    }, { passive: true });
    dialog.addEventListener('touchmove', (event) => {
        if (event.touches.length !== 1) touch = null;
    }, { passive: true });
    dialog.addEventListener('touchend', (event) => {
        if (!touch) return;
        const start = touch;
        touch = null;
        const point = [...event.changedTouches].find((item) => item.identifier === start.identifier);
        if (!point || event.touches.length > 0) return;
        advance(swipeDelta(start, { x: point.clientX, y: point.clientY }));
    }, { passive: true });
    dialog.addEventListener('touchcancel', () => {
        touch = null;
    }, { passive: true });

    section.querySelectorAll('[data-personal-album]')
        .forEach((album) => {
            const preview = album.querySelector('[data-personal-preview]');
            const albumEntries = [...album.querySelectorAll('[data-personal-entry]')];
            if (!preview || !albumEntries.length || preview.tagName === 'BUTTON') {
                return;
            }
            const button = document.createElement('button');
            button.type = 'button';
            button.className = preview.className;
            button.setAttribute('data-personal-preview', '');
            button.setAttribute('aria-haspopup', 'dialog');
            button.setAttribute('aria-controls', dialog.id);
            button.setAttribute('aria-label', `Open ${album.dataset.personalAlbum} album — ${albumEntries[0].dataset.title}`);
            button.append(...preview.childNodes);
            button.addEventListener('click', () => {
                if (dialog.open) return;
                state = {
                    entries: albumEntries,
                    index: 0,
                    kind: album.dataset.personalAlbum,
                    trigger: button
                };
                heading.textContent = album.querySelector('h3').textContent;
                render();
                dialog.showModal();
            });
            preview.replaceWith(button);
        });
    initializedDialogs.add(dialog);
};
