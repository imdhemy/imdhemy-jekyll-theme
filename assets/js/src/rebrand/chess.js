import { latestGame } from './chess-data';
import { createBoard } from './chess-board';
import { chessReplay } from './chess-replay';
import { personalDialog } from './personal-dialog';

const initializedWidgets = new WeakSet();

const loadingPawn = (piecesUrl) => {
    const namespace = 'http://www.w3.org/2000/svg';
    const pawn = document.createElementNS(namespace, 'svg');
    pawn.setAttribute('viewBox', '0 0 40 40');
    pawn.setAttribute('class', 'rebrand-personal__chess-pawn');
    pawn.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(namespace, 'use');
    use.setAttribute('href', `${piecesUrl}#bp`);
    pawn.append(use);
    return pawn;
};

export const init = () => {
    const widget = document.querySelector('[data-personal-chess]');
    if (!widget || initializedWidgets.has(widget) || !widget.dataset.username.trim()) return;
    const host = widget.querySelector('[data-chess-state]');
    if (!host) return;
    const username = widget.dataset.username.trim();
    const piecesUrl = widget.dataset.piecesUrl;
    let pending = false;
    let previewBoard = null;

    const load = async ({ bypassCache = false } = {}) => {
        if (pending) return;
        pending = true;
        previewBoard?.destroy();
        previewBoard = null;
        const message = document.createElement('p');
        message.setAttribute('role', 'status');
        message.textContent = 'Loading recent game…';
        host.replaceChildren(loadingPawn(piecesUrl), message);
        try {
            const game = await latestGame(username, { bypassCache });
            if (!game) {
                host.replaceChildren(message);
                message.textContent = 'No recent game available.';
                return;
            }
            const dialog = personalDialog();
            const preview = document.createElement(dialog ? 'button' : 'div');
            preview.className = 'rebrand-personal__preview rebrand-personal__preview--chess';
            const target = document.createElement('span');
            target.className = 'rebrand-personal__chess-board';
            preview.append(target);
            host.replaceChildren(preview);
            previewBoard = createBoard(target, game, piecesUrl, game.positions.length - 1);
            if (dialog) {
                preview.type = 'button';
                preview.setAttribute('aria-label', `Replay ${game.white} versus ${game.black}`);
                preview.setAttribute('aria-haspopup', 'dialog');
                preview.setAttribute('aria-controls', dialog.id);
                preview.addEventListener('click', () => dialog.open(chessReplay(game, piecesUrl), preview));
            }
        } catch {
            previewBoard?.destroy();
            previewBoard = null;
            const retry = document.createElement('button');
            retry.type = 'button';
            retry.className = 'rebrand-button';
            retry.textContent = 'Retry';
            retry.addEventListener('click', () => load({ bypassCache: true }));
            message.textContent = 'Couldn’t load the recent game.';
            host.replaceChildren(message, retry);
        } finally {
            pending = false;
        }
    };
    initializedWidgets.add(widget);
    load();
};
