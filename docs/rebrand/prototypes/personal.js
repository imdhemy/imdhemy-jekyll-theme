// Book and game titles and covers were supplied by the user.
const personalAlbums = {
  reading: [
    { title: 'The First 90 Days', author: 'Michael D. Watkins', current: true, rating: null, status: 'Currently reading', image: 'assets/the-first-90-days.png', width: 993, height: 1500,
      caption: [
        'A new role brings a lot of questions before it brings clear answers. I like having a book nearby that gives me something to reflect on, then putting it down and returning to the situation with fresh eyes. Some chapters invite a quick read; others deserve a slower evening and a few notes in the margin.',
        'I tend to read a little at a time. A useful idea is more likely to stay with me when I can connect it to a conversation or an experience from the week. That makes this the kind of book I can revisit instead of rushing to finish.',
        'For now, the bookmark is staying here. I am leaving room to change my mind, return to earlier pages, and see which ideas still feel useful after the first impression has passed.'
      ] },
    { title: 'The Standout Developer', author: 'Randall Kanna', current: false, rating: 4, sampleRating: true, status: 'Previously read', image: 'assets/the-standout-developer.png', width: 1005, height: 1301 }
  ],
  playing: [
    { title: 'PES 2019', studio: 'PES Productions', current: true, rating: null, status: 'Currently playing', image: 'assets/pes-2019.png', width: 1263, height: 1500,
      caption: [
        'Some evenings I just want to pick a team and play a match. There is something familiar about returning to a football game after a busy day: a few minutes choosing the lineup, a plan that may or may not survive the first half, and another chance to get it right in the next match.',
        'I enjoy the little moments as much as the result. A passing move that finally comes together, an unexpected save, or a late goal can make a short session memorable. I can spend just as long adjusting a formation as actually playing, especially when I have convinced myself that one small change will make the difference.',
        'This is an easy game to keep coming back to. Sometimes there is time for a longer session, and sometimes one match is enough. Either way, I usually leave with an idea for what I would like to try next time.'
      ] },
    { title: 'The Last of Us Remastered', studio: 'Naughty Dog', current: false, rating: null, status: 'Previously played', image: 'assets/the-last-of-us-remastered.png', width: 1263, height: 1500 }
  ]
};

// Keep the preview's rear cover tied to the same entry used by the album.
function syncPersonalStack(art, entries) {
  const rear = art.querySelector('.album-rear');
  const previous = entries[1];
  rear.hidden = !previous;
  art.classList.toggle('album-stack', Boolean(previous));
  if (previous) {
    const image = rear.querySelector('img');
    image.src = previous.image;
    image.width = previous.width;
    image.height = previous.height;
  }
}
document.querySelectorAll('[data-personal]').forEach(button => {
  const entries = personalAlbums[button.dataset.personal];
  const art = button.querySelector('.personal-art');
  if (entries && art) syncPersonalStack(art, entries);
});

// A legal demonstration sequence. Production will supply parsed game positions.
const replayMoves = ['Start', 'e4', 'e5', 'Qh5', 'Nc6', 'Bc4', 'Nf6', 'Qxf7#'];
const replayTransfers = [['e2', 'e4'], ['e7', 'e5'], ['d1', 'h5'], ['b8', 'c6'], ['f1', 'c4'], ['g8', 'f6'], ['h5', 'f7']];
const initialPosition = {};
const files = 'abcdefgh';
const backRank = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
backRank.forEach((piece, index) => {
  initialPosition[files[index] + '1'] = `w${piece}`;
  initialPosition[files[index] + '2'] = 'wP';
  initialPosition[files[index] + '7'] = 'bP';
  initialPosition[files[index] + '8'] = `b${piece}`;
});
const personalBoards = new WeakMap();
const personalBoardObserver = new ResizeObserver(entries => {
  entries.forEach(({ target, contentRect }) => {
    const state = personalBoards.get(target);
    if (state && state.width !== contentRect.width) {
      state.width = contentRect.width;
      state.board.resize();
      highlightPersonalMove(target, state.move);
    }
  });
});
function highlightPersonalMove(target, move) {
  target.querySelectorAll('.last-move').forEach(square => square.classList.remove('last-move'));
  (replayTransfers[move - 1] || []).forEach(coordinate => {
    target.querySelector(`[data-square="${coordinate}"]`)?.classList.add('last-move');
  });
}
function drawPersonalBoard(target, move) {
  const position = { ...initialPosition };
  replayTransfers.slice(0, move).forEach(([from, to]) => {
    position[to] = position[from];
    delete position[from];
  });
  let state = personalBoards.get(target);
  if (!state) {
    state = {
      board: Chessboard(target, {
        position,
        pieceTheme: 'https://cdn.jsdelivr.net/gh/oakmac/chessboardjs@v1.0.0/website/img/chesspieces/wikipedia/{piece}.png',
        draggable: false,
        showNotation: true,
        moveSpeed: 0,
        appearSpeed: 0
      }),
      move,
      width: null
    };
    personalBoards.set(target, state);
    personalBoardObserver.observe(target);
  } else {
    state.move = move;
    state.board.position(position, false);
  }
  highlightPersonalMove(target, move);
}
function releasePersonalReplay() {
  const target = personalArtwork.querySelector('.chess-board');
  const state = target && personalBoards.get(target);
  if (state) {
    personalBoardObserver.unobserve(target);
    state.board.destroy();
    personalBoards.delete(target);
  }
}
drawPersonalBoard(document.querySelector('#chess-preview'), replayMoves.length - 1);
const personalDialog = document.querySelector('.personal-dialog');
const personalContent = document.querySelector('#personal-content');
const personalArtwork = document.querySelector('#personal-artwork');
const personalPrevious = document.querySelector('#personal-previous');
const personalNext = document.querySelector('#personal-next');
const personalPosition = document.querySelector('#personal-position');
const personalAnnouncement = document.querySelector('#personal-announcement');
const personalControls = document.querySelector('.personal-controls');
const personalCounter = document.querySelector('.personal-counter');
let personalKind = 'reading';
let personalIndex = 0;
let personalTrigger;

function renderChessEntry() {
  let board = personalArtwork.querySelector('.chess-board');
  let moves = personalContent.querySelector('.personal-moves');
  if (!board) {
    board = document.createElement('div');
    board.className = 'chess-board';
    board.setAttribute('role', 'img');
    const summary = document.createElement('p');
    summary.textContent = 'White vs Black · Demonstration match · 1–0';
    moves = document.createElement('div');
    moves.className = 'personal-moves';
    moves.setAttribute('role', 'group');
    moves.setAttribute('aria-label', 'Select a move');
    replayMoves.forEach((move, index) => {
      const button = document.createElement('button');
      button.className = 'button button-utility';
      button.textContent = index === 0 ? move : `${Math.ceil(index / 2)}${index % 2 ? '.' : '…'} ${move}`;
      button.addEventListener('click', () => {
        personalIndex = index;
        renderPersonalEntry();
      });
      moves.append(button);
    });
    personalArtwork.append(board);
    personalContent.append(summary, moves);
  }
  drawPersonalBoard(board, personalIndex);
  board.setAttribute('aria-label', personalIndex === 0 ? 'Demonstration game, starting position' : `Demonstration game after ${replayMoves[personalIndex]}`);
  moves.querySelectorAll('button').forEach((button, index) => {
    if (index === personalIndex) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  // Scroll only the move list so the board and dialog controls stay in place.
  const selected = moves.querySelector('[aria-current="step"]');
  const bottom = selected.offsetTop + selected.offsetHeight;
  if (selected.offsetTop < moves.scrollTop) moves.scrollTop = selected.offsetTop;
  else if (bottom > moves.scrollTop + moves.clientHeight) moves.scrollTop = bottom - moves.clientHeight;
}

function personalIcon(name) {
  const namespace = 'http://www.w3.org/2000/svg';
  const icon = document.createElementNS(namespace, 'svg');
  icon.setAttribute('class', 'theme-icon');
  icon.setAttribute('width', '24');
  icon.setAttribute('height', '24');
  icon.setAttribute('viewBox', '0 0 512 512');
  icon.setAttribute('fill', 'currentColor');
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('focusable', 'false');
  const reference = document.createElementNS(namespace, 'use');
  reference.setAttribute('href', `assets/ionicons/${name}.svg#icon`);
  icon.append(reference);
  return icon;
}

function personalEntryMetadata(entry, kind) {
  const metadata = document.createElement('div');
  metadata.className = 'personal-entry-heading';
  const status = document.createElement('p');
  status.className = 'personal-entry-status';
  status.textContent = entry.status;
  const titleRow = document.createElement('div');
  titleRow.className = 'personal-entry-title';
  const title = document.createElement('h3');
  title.textContent = entry.title;
  titleRow.append(personalIcon(kind === 'reading' ? 'book-outline' : 'game-controller-outline'), title);
  metadata.append(titleRow);
  const creator = kind === 'reading' ? entry.author : entry.studio;
  if (creator) {
    const creatorRow = document.createElement('p');
    creatorRow.className = 'personal-entry-creator';
    const label = document.createElement('span');
    label.className = 'personal-sr-only';
    label.textContent = kind === 'reading' ? 'Author ' : 'Studio ';
    const name = document.createElement('span');
    name.textContent = creator;
    creatorRow.append(personalIcon(kind === 'reading' ? 'create-outline' : 'business-outline'), label, name);
    metadata.append(creatorRow);
  }
  // Current entries always remain unrated, even if a score is supplied.
  const score = !entry.current && Number.isInteger(entry.rating) && entry.rating >= 1 && entry.rating <= 5
    ? entry.rating : null;
  const rating = document.createElement('div');
  rating.className = 'personal-rating';
  rating.setAttribute('role', 'img');
  rating.setAttribute('aria-label', score === null ? 'Not rated yet' : `${score} out of 5 stars`);
  for (let star = 1; star <= 5; star++) {
    const filled = score !== null && star <= score;
    const icon = personalIcon(filled ? 'star' : 'star-outline');
    if (filled) icon.classList.add('personal-star-filled');
    rating.append(icon);
  }
  const review = document.createElement('div');
  review.className = 'personal-entry-review';
  review.append(rating, status);
  metadata.append(review);
  if (entry.sampleRating && score !== null) {
    const disclosure = document.createElement('p');
    disclosure.className = 'personal-sample';
    disclosure.textContent = 'Prototype · Sample rating';
    metadata.append(disclosure);
  }
  return metadata;
}

function renderPersonalEntry() {
  const isChess = personalKind === 'chess';
  personalDialog.dataset.personal = personalKind;
  const count = isChess ? replayMoves.length : personalAlbums[personalKind].length;
  document.querySelector('#personal-dialog-title').textContent = { reading: 'Reading', playing: 'Playing', chess: 'Recent game' }[personalKind];
  if (isChess) {
    renderChessEntry();
  } else {
    personalContent.replaceChildren();
    personalArtwork.replaceChildren();
    const entry = personalAlbums[personalKind][personalIndex];
    const art = document.createElement('div');
    art.className = `personal-art ${personalKind === 'reading' ? 'book-art' : 'game-art'}`;
    art.setAttribute('aria-hidden', 'true');
    const cover = document.createElement('img');
    cover.src = entry.image;
    cover.alt = '';
    cover.width = entry.width;
    cover.height = entry.height;
    if (personalKind === 'playing') {
      const frame = document.createElement('span');
      frame.className = 'game-cover';
      frame.append(cover);
      art.append(frame);
    } else {
      art.append(cover);
    }
    personalArtwork.append(art);
    personalContent.append(personalEntryMetadata(entry, personalKind));
    if (entry.note) {
      const note = document.createElement('p');
      note.textContent = entry.note;
      personalContent.append(note);
    }
    if (entry.caption?.length) {
      const caption = document.createElement('div');
      caption.className = 'personal-caption';
      const disclosure = document.createElement('p');
      disclosure.className = 'personal-sample';
      disclosure.textContent = 'Sample caption';
      caption.append(disclosure);
      entry.caption.forEach(text => {
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        caption.append(paragraph);
      });
      personalContent.append(caption);
    }
    personalContent.scrollTop = 0;
    const nextEntry = personalAlbums[personalKind][personalIndex + 1];
    if (nextEntry) {
      const preload = new Image();
      preload.src = nextEntry.image;
    }
  }
  // Keep navigation focusable at either boundary, including after a click.
  personalPrevious.setAttribute('aria-disabled', String(personalIndex === 0));
  personalNext.setAttribute('aria-disabled', String(personalIndex === count - 1));
  personalPrevious.setAttribute('aria-label', isChess ? 'Previous move' : 'Previous entry');
  personalNext.setAttribute('aria-label', isChess ? 'Next move' : 'Next entry');
  personalControls.hidden = count <= 1;
  if (isChess) personalControls.insertBefore(personalPosition, personalNext);
  else personalCounter.append(personalPosition);
  personalCounter.hidden = isChess || count <= 1;
  personalPosition.textContent = isChess ? `${personalIndex} / ${count - 1} moves` : `${personalIndex + 1} / ${count}`;
  personalAnnouncement.textContent = isChess
    ? `${personalPosition.textContent}. ${replayMoves[personalIndex]}`
    : `${personalPosition.textContent}. ${personalAlbums[personalKind][personalIndex].title}. ${personalAlbums[personalKind][personalIndex].status}`;
}
function advancePersonalEntry(delta) {
  const count = personalKind === 'chess' ? replayMoves.length : personalAlbums[personalKind].length;
  const nextIndex = Math.max(0, Math.min(count - 1, personalIndex + delta));
  if (nextIndex === personalIndex) return;
  personalIndex = nextIndex;
  renderPersonalEntry();
}
document.querySelectorAll('[data-personal]').forEach(button => {
  button.addEventListener('click', () => {
    personalTrigger = button;
    personalKind = button.dataset.personal;
    personalIndex = 0;
    releasePersonalReplay();
    personalContent.replaceChildren();
    personalArtwork.replaceChildren();
    personalContent.scrollTop = 0;
    personalDialog.showModal();
    renderPersonalEntry();
  });
});
document.querySelector('#personal-close').addEventListener('click', () => personalDialog.close());
personalDialog.addEventListener('close', () => {
  releasePersonalReplay();
  personalTrigger?.focus();
});
personalPrevious.addEventListener('click', () => advancePersonalEntry(-1));
personalNext.addEventListener('click', () => advancePersonalEntry(1));
personalDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    advancePersonalEntry(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
let personalTouch = null;
personalArtwork.addEventListener('touchstart', event => {
  personalTouch = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY };
}, { passive: true });
personalArtwork.addEventListener('touchend', event => {
  if (!personalTouch) return;
  const dx = event.changedTouches[0].clientX - personalTouch.x;
  const dy = event.changedTouches[0].clientY - personalTouch.y;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) advancePersonalEntry(dx < 0 ? 1 : -1);
  personalTouch = null;
}, { passive: true });
personalArtwork.addEventListener('touchcancel', () => { personalTouch = null; });
