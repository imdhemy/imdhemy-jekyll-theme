import { personalDialog } from './personal-dialog';

const initializedSections = new WeakSet();

export const init = () => {
    const section = document.querySelector('[data-personal-section]');
    if (!section || initializedSections.has(section)) return;
    const dialog = personalDialog();
    if (!dialog) return;

    section.querySelectorAll('[data-personal-album]').forEach((album) => {
        const preview = album.querySelector('[data-personal-preview]');
        const entries = [...album.querySelectorAll('[data-personal-entry]')];
        if (!preview || !entries.length || preview.tagName === 'BUTTON') return;
        const kind = album.dataset.personalAlbum;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = preview.className;
        button.setAttribute('data-personal-preview', '');
        button.setAttribute('aria-haspopup', 'dialog');
        button.setAttribute('aria-controls', dialog.id);
        button.setAttribute('aria-label', `Open ${kind} album — ${entries[0].dataset.title}`);
        button.append(...preview.childNodes);
        button.addEventListener('click', () => dialog.open({
            title: album.querySelector('h3').textContent,
            kind,
            length: entries.length,
            description(index) {
                const entry = entries[index];
                const action = kind === 'reading' ? 'read' : 'played';
                const status = entry.dataset.current === 'false' ? `Previously ${action}` : `Currently ${kind}`;
                return `${entry.dataset.title}. ${status}`;
            },
            render(index, hosts) {
                const restoreDetailsFocus = hosts.details.contains(document.activeElement);
                const fragment = entries[index].content.cloneNode(true);
                const details = fragment.querySelector('.rebrand-personal__details');
                hosts.artwork.replaceChildren(fragment.querySelector('.rebrand-personal__artwork'));
                hosts.details.replaceChildren(details);
                details.scrollTop = 0;
                if (restoreDetailsFocus) details.focus({ preventScroll: true });
            }
        }, button));
        preview.replaceWith(button);
    });
    initializedSections.add(section);
};
