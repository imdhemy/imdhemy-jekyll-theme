import { Chess } from 'chess.js';

const cacheDuration = 24 * 60 * 60 * 1000;
const cacheKey = (username) => `rebrand.chess.v1.${username.trim().toLowerCase()}`;

const completedGame = (game) => game?.rules === 'chess'
    && Number.isFinite(game.end_time)
    && typeof game.white?.username === 'string' && game.white.username.trim() !== ''
    && typeof game.black?.username === 'string' && game.black.username.trim() !== ''
    && typeof game.white.result === 'string' && game.white.result !== ''
    && typeof game.black.result === 'string' && game.black.result !== ''
    && typeof game.pgn === 'string'
    && /\b(?:1-0|0-1|1\/2-1\/2)\s*$/.test(game.pgn);

const cachedGame = (username) => {
    try {
        const cached = JSON.parse(localStorage.getItem(cacheKey(username)));
        const age = Date.now() - cached?.timestamp;
        if (!Number.isFinite(cached?.timestamp) || age < 0 || age >= cacheDuration
            || !completedGame(cached.game)) return null;
        const players = [cached.game.white.username, cached.game.black.username];
        if (!players.some((player) => player.toLowerCase() === username)) return null;
        return cached.game;
    } catch {
        return null;
    }
};

const cacheGame = (username, game) => {
    try {
        localStorage.setItem(cacheKey(username), JSON.stringify({ timestamp: Date.now(), game }));
    } catch {
        // Storage is optional; the fetched game remains available for this visit.
    }
};

const apiRoot = 'https://api.chess.com/pub/player/';

const fetchJson = async (url) => {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`Chess request failed (${response.status})`);
    return response.json();
};

const fetchLatestGame = async (username) => {
    const playerRoot = `${apiRoot}${encodeURIComponent(username.toLowerCase())}`;
    const archiveList = await fetchJson(`${playerRoot}/games/archives`);
    if (!Array.isArray(archiveList.archives)) throw new Error('Invalid chess archives');
    const archives = archiveList.archives.map((archive) => {
        const path = new URL(archive).pathname;
        const month = path.match(/\/games\/(\d{4}\/\d{2})$/);
        if (!month) throw new Error('Invalid chess archive');
        return month[1];
    }).sort().reverse();

    for (const month of archives) {
        const archive = await fetchJson(`${playerRoot}/games/${month}`);
        if (!Array.isArray(archive.games)) throw new Error('Invalid chess games');
        const games = archive.games.filter(completedGame);
        games.sort((left, right) => right.end_time - left.end_time);
        if (games.length) {
            return games[0];
        }
    }
    return null;
};

const resultSummary = (result, white, black) => {
    if (result === '1/2-1/2') {
        return {
            score: '½–½',
            label: 'White one half, Black one half',
            outcome: 'Draw',
            icon: 'swap-horizontal-outline'
        };
    }
    if (result !== '1-0' && result !== '0-1') throw new Error('Invalid chess result');
    const whiteWon = result === '1-0';
    return {
        score: result.replace('-', '–'),
        label: whiteWon ? 'White 1, Black 0' : 'White 0, Black 1',
        outcome: `${whiteWon ? white : black} won`,
        icon: 'trophy-outline'
    };
};

const parseGame = (game, username) => {
    const declaredResult = game.pgn.match(/^\s*\[Result\s+"([^"]*)"\s*\]/m)?.[1];
    const marker = game.pgn.trim().match(/(?:^|\s)(1-0|0-1|1\/2-1\/2)$/)?.[1];
    if (!['1-0', '0-1', '1/2-1/2'].includes(declaredResult) || declaredResult !== marker) {
        throw new Error('Inconsistent chess result');
    }
    const chess = new Chess();
    chess.loadPgn(game.pgn);
    const moves = chess.history({ verbose: true }).map((move) => ({
        ...move,
        label: `${move.before.split(' ')[5]}${move.color === 'w' ? '.' : '…'} ${move.san}`
    }));
    const headers = chess.getHeaders();
    if (headers.Result !== declaredResult) throw new Error('Inconsistent chess result');
    const initial = moves.length ? moves[0].before : chess.fen();
    const positions = [initial, ...moves.map((move) => move.after)];
    const white = game.white.username;
    const black = game.black.username;
    const orientation = black.toLowerCase() === username ? 'b' : 'w';
    return {
        positions,
        moves,
        white,
        black,
        orientation,
        result: headers.Result,
        summary: resultSummary(headers.Result, white, black),
        players: [
            { color: 'White', name: white, orientation: 'w', current: orientation === 'w' },
            { color: 'Black', name: black, orientation: 'b', current: orientation === 'b' }
        ]
    };
};

export const latestGame = async (username, { bypassCache = false } = {}) => {
    const normalizedUsername = username.trim().toLowerCase();
    const cached = bypassCache ? null : cachedGame(normalizedUsername);
    if (cached) {
        try {
            return parseGame(cached, normalizedUsername);
        } catch {
            // A malformed cached PGN must not prevent a fresh request.
        }
    }
    const game = await fetchLatestGame(normalizedUsername);
    if (!game) return null;
    const replay = parseGame(game, normalizedUsername);
    cacheGame(normalizedUsername, game);
    return replay;
};
