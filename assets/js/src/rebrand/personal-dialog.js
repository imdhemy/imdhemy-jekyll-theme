const controllers = new WeakMap();

const nextPosition = (state, index) => {
    if (index < 0 || index >= state.session.length || index === state.index) return state;
    return { ...state, index };
};

const swipeDelta = (start, end) => {
    const x = end.clientX - start.x;
    const y = end.clientY - start.y;
    if (Math.abs(x) <= 50 || Math.abs(x) <= Math.abs(y)) return 0;
    return x < 0 ? 1 : -1;
};

export const personalDialog = () => {
    const dialog = document.querySelector('[data-personal-dialog]');
    if (!dialog || typeof dialog.showModal !== 'function') return null;
    if (controllers.has(dialog)) return controllers.get(dialog);

    const artwork = dialog.querySelector('[data-personal-artwork]');
    const details = dialog.querySelector('[data-personal-details]');
    const heading = dialog.querySelector('#personal-dialog-title');
    const close = dialog.querySelector('[data-personal-close]');
    const previous = dialog.querySelector('[data-personal-previous]');
    const next = dialog.querySelector('[data-personal-next]');
    const position = dialog.querySelector('[data-personal-position]');
    const controls = dialog.querySelector('.rebrand-personal__controls');
    const counter = dialog.querySelector('[data-personal-counter]');
    const announcement = dialog.querySelector('[data-personal-announcement]');
    const gallery = dialog.querySelector('.rebrand-personal__gallery');
    if (!artwork || !details || !heading || !close || !previous || !next || !position
        || !controls || !counter || !announcement || !gallery) return null;

    let state = null;
    let touch = null;
    const errors = new WeakMap();
    const errorStatus = (trigger) => {
        if (!errors.has(trigger)) {
            const status = document.createElement('p');
            status.setAttribute('role', 'status');
            trigger.after(status);
            errors.set(trigger, status);
        }
        return errors.get(trigger);
    };
    const finishSession = (restoreFocus) => {
        const finished = state;
        state = null;
        touch = null;
        if (!finished) return;
        try {
            finished.session.dispose?.();
        } catch (error) {
            console.error('Personal dialog cleanup failed', error);
        } finally {
            try {
                artwork.replaceChildren();
                details.replaceChildren();
                announcement.textContent = '';
            } finally {
                if (restoreFocus) finished.trigger.focus({ preventScroll: true });
            }
        }
    };
    const recover = (error) => {
        const failed = state;
        console.error('Personal dialog rendering failed', error);
        try {
            if (dialog.open) dialog.close();
        } finally {
            finishSession(true);
            if (failed) errorStatus(failed.trigger).textContent = `Couldn’t display ${failed.session.title}. Try again.`;
        }
    };
    const render = () => {
        try {
            state.session.render(state.index, { artwork, details }, select);
            previous.setAttribute('aria-disabled', String(state.index === 0));
            next.setAttribute('aria-disabled', String(state.index === state.session.length - 1));
            controls.hidden = state.session.length <= 1;
            counter.hidden = state.session.length <= 1 || state.session.kind === 'chess';
            position.textContent = state.session.kind === 'chess'
                ? `${state.index} / ${state.session.length - 1} moves`
                : `${state.index + 1} / ${state.session.length}`;
            announcement.textContent = `${position.textContent}. ${state.session.description(state.index)}`;
            touch = null;
        } catch (error) {
            recover(error);
        }
    };
    const select = (index) => {
        if (!dialog.open || !state) return;
        const nextState = nextPosition(state, index);
        if (state === nextState) return;
        state = nextState;
        render();
    };
    const advance = (delta) => { if (state) select(state.index + delta); };

    close.addEventListener('click', () => dialog.close());
    previous.addEventListener('click', () => advance(-1));
    next.addEventListener('click', () => advance(1));
    dialog.addEventListener('close', () => {
        if (dialog.open || !state) return;
        finishSession(true);
    });
    dialog.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
            || event.target.closest('input, textarea, select, a, [contenteditable]')
            || window.getSelection()?.toString()) return;
        event.preventDefault();
        advance(event.key === 'ArrowLeft' ? -1 : 1);
    });
    dialog.addEventListener('touchstart', (event) => {
        if (event.touches.length !== 1 || !event.target.closest('[data-personal-artwork]')) {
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
        const end = [...event.changedTouches].find((point) => point.identifier === start.identifier);
        if (end && event.touches.length === 0) advance(swipeDelta(start, end));
    }, { passive: true });
    dialog.addEventListener('touchcancel', () => { touch = null; }, { passive: true });

    const controller = {
        id: dialog.id,
        open(session, trigger) {
            if (dialog.open) return;
            finishSession(false);
            if (errors.has(trigger)) errors.get(trigger).textContent = '';
            state = { session, trigger, index: 0 };
            heading.textContent = session.title;
            dialog.dataset.personalKind = session.kind;
            previous.setAttribute('aria-label', session.kind === 'chess' ? 'Previous move' : 'Previous entry');
            next.setAttribute('aria-label', session.kind === 'chess' ? 'Next move' : 'Next entry');
            if (session.kind === 'chess') {
                controls.insertBefore(position, next);
                gallery.append(controls);
            } else {
                counter.append(position);
                gallery.append(controls);
            }
            // Size-dependent boards need the open dialog's layout before mounting.
            try {
                dialog.showModal();
                render();
            } catch (error) {
                recover(error);
            }
        }
    };
    controllers.set(dialog, controller);
    return controller;
};
