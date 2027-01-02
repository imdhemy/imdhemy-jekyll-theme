import { createBoard } from './chess-board';

const playerRow = (player) => {
    const row = document.createElement('span');
    row.className = 'rebrand-personal__match-player';
    const icon = document.createElement('ion-icon');
    icon.setAttribute('name', player.orientation === 'w' ? 'ellipse-outline' : 'ellipse');
    icon.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.className = 'rebrand-personal__sr-only';
    label.textContent = `${player.color} `;
    const username = document.createElement(player.current ? 'a' : 'span');
    username.textContent = player.name;
    if (player.current) {
        username.className = 'rebrand-link';
        username.href = `https://www.chess.com/member/${encodeURIComponent(player.name.trim().toLowerCase())}`;
    }
    row.append(icon, label, username);
    return row;
};

const matchPanel = (game) => {
    const match = document.createElement('div');
    match.className = 'rebrand-personal__match';
    const score = document.createElement('span');
    score.className = 'rebrand-personal__match-score';
    score.setAttribute('role', 'img');
    score.setAttribute('aria-label', game.summary.label);
    score.textContent = game.summary.score;
    const outcome = document.createElement('p');
    outcome.className = 'rebrand-personal__match-outcome';
    const icon = document.createElement('ion-icon');
    icon.setAttribute('name', game.summary.icon);
    icon.setAttribute('aria-hidden', 'true');
    const text = document.createElement('span');
    text.textContent = game.summary.outcome;
    outcome.append(icon, text);
    match.append(playerRow(game.players[0]), score, playerRow(game.players[1]), outcome);
    return match;
};

const moveList = (game, select) => {
    const moves = document.createElement('div');
    moves.className = 'rebrand-personal__moves';
    moves.setAttribute('role', 'group');
    moves.setAttribute('aria-label', 'Select a move');
    ['Start', ...game.moves.map((move) => move.label)].forEach((label, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'rebrand-button rebrand-button--utility rebrand-button--compact';
        button.textContent = label;
        button.tabIndex = index === 0 ? 0 : -1;
        button.addEventListener('click', () => {
            select(index);
            button.focus({ preventScroll: true });
        });
        moves.append(button);
    });
    moves.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const buttons = [...moves.children];
        const index = buttons.indexOf(event.target);
        if (index < 0) return;
        const columns = getComputedStyle(moves).gridTemplateColumns.split(/\s+/).length;
        const targets = {
            ArrowLeft: index - 1,
            ArrowRight: index + 1,
            ArrowUp: index - columns,
            ArrowDown: index + columns,
            Home: 0,
            End: buttons.length - 1
        };
        if (!(event.key in targets)) return;
        event.preventDefault();
        event.stopPropagation();
        const target = targets[event.key];
        if (target < 0 || target >= buttons.length) return;
        select(target);
        buttons[target].focus({ preventScroll: true });
    });
    return moves;
};

const revealMove = (moves, index, details) => {
    [...moves.children].forEach((button, moveIndex) => {
        button.tabIndex = moveIndex === index ? 0 : -1;
        if (moveIndex === index) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
    });
    const selected = moves.children[index].getBoundingClientRect();
    const panel = details.getBoundingClientRect();
    const top = panel.top + details.clientTop;
    const bottom = top + details.clientHeight;
    if (selected.top < top) details.scrollTop += selected.top - top;
    else if (selected.bottom > bottom) details.scrollTop += selected.bottom - bottom;
};

export const chessReplay = (game, piecesUrl) => {
    let board = null;
    let moves = null;
    let details = null;
    return {
        kind: 'chess',
        title: 'Recent game',
        length: game.positions.length,
        description(index) {
            return index ? game.moves[index - 1].san : 'Starting position';
        },
        render(index, hosts, select) {
            if (!board) {
                const target = document.createElement('div');
                target.className = 'rebrand-personal__chess-board';
                hosts.artwork.replaceChildren(target);
                board = createBoard(target, game, piecesUrl, index);
                details = document.createElement('div');
                details.className = 'rebrand-personal__details';
                details.tabIndex = 0;
                details.setAttribute('role', 'region');
                details.setAttribute('aria-label', 'Game details');
                moves = moveList(game, select);
                const attribution = document.createElement('p');
                attribution.className = 'rebrand-personal__chess-attribution';
                attribution.textContent = 'Not affiliated with Chess.com.';
                details.append(matchPanel(game), moves, attribution);
                hosts.details.replaceChildren(details);
            } else {
                board.show(index);
            }
            revealMove(moves, index, details);
        },
        dispose() {
            board?.destroy();
            board = null;
            moves = null;
            details = null;
        }
    };
};
