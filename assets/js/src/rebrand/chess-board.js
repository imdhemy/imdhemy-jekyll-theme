import { Chessboard, BORDER_TYPE } from 'cm-chessboard';

let boardSequence = 0;

const describePosition = (fen) => {
    const pieceNames = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };
    const pieces = [];
    fen.split(' ')[0].split('/').forEach((rank, rankIndex) => {
        let file = 0;
        for (const piece of rank) {
            if (piece >= '1' && piece <= '8') {
                file += Number(piece);
            } else {
                const color = piece === piece.toUpperCase() ? 'White' : 'Black';
                pieces.push(`${color} ${pieceNames[piece.toLowerCase()]} ${'abcdefgh'[file]}${8 - rankIndex}`);
                file += 1;
            }
        }
    });
    return pieces.join('. ');
};

export const createBoard = (element, game, piecesUrl, initialIndex) => {
    let index = initialIndex;
    let board = null;
    let observer = null;
    const description = document.createElementNS('http://www.w3.org/2000/svg', 'desc');
    description.id = `personal-chess-position-${++boardSequence}`;
    const destroy = () => {
        observer?.disconnect();
        observer = null;
        const ownedBoard = board;
        board = null;
        try {
            ownedBoard?.destroy();
        } finally {
            element.replaceChildren();
        }
    };
    const highlight = () => {
        element.querySelectorAll('.square[data-square]').forEach((square) => {
            const move = game.moves[index - 1];
            square.classList.toggle('last-move', Boolean(move)
                && [move.from, move.to].includes(square.dataset.square));
        });
    };
    const label = () => {
        const step = index ? `after ${game.moves[index - 1].san}` : 'starting position';
        element.querySelector('svg').setAttribute('aria-label', `${game.white} versus ${game.black}, ${step}`);
        description.textContent = describePosition(game.positions[index]);
    };
    try {
        board = new Chessboard(element, {
            position: game.positions[index],
            orientation: game.orientation,
            assetsCache: false,
            style: {
                cssClass: 'rebrand-chessboard',
                borderType: BORDER_TYPE.none,
                showCoordinates: true,
                pieces: { file: piecesUrl, tileSize: 40 },
                animationDuration: 0
            }
        });
        const svg = element.querySelector('svg');
        svg.append(description);
        svg.setAttribute('aria-describedby', description.id);
        observer = new MutationObserver(highlight);
        observer.observe(element.querySelector('.board'), { childList: true });
        highlight();
        label();
    } catch (error) {
        destroy();
        throw error;
    }
    return {
        show(nextIndex) {
            index = nextIndex;
            board.setPosition(game.positions[index], false);
            highlight();
            label();
        },
        destroy
    };
};
