const appearance = document.querySelector('.appearance');

function syncAppearance() {
  const isDark = document.documentElement.dataset.appearance === 'dark';
  appearance.setAttribute('aria-pressed', String(isDark));
  appearance.title = isDark ? 'Switch to light appearance' : 'Switch to dark appearance';
}

appearance.hidden = false;
syncAppearance();
appearance.addEventListener('click', () => {
  const value = document.documentElement.dataset.appearance === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.appearance = value;
  try { localStorage.setItem('rebrand-home-appearance', value); } catch {}
  syncAppearance();
});

const searchToggle = document.querySelector('.search-toggle');
const searchPanel = document.querySelector('#home-search');
const searchInput = document.querySelector('#search-query');
const searchClear = document.querySelector('.search-clear');
const searchStatus = document.querySelector('#search-status');
const searchResults = document.querySelector('#search-results');

// Match the existing static search's normalization and default limits.
const normalizeSearchText = (value) => value
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

// A curated shared index keeps direct-file prototypes searchable on every page.
// Local fixtures and live writing are labeled separately in result context.
const prototypeDocuments = [
  {
    "title": "Journal",
    "url": "journal.html",
    "type": "Journal",
    "content": "Browse the prototype article collection and topics.",
    "context": "Prototype"
  },
  {
    "title": "Theme",
    "url": "topic.html",
    "type": "Topic",
    "content": "Browse eight theme-tagged example posts and an empty-topic state.",
    "context": "Prototype"
  },
  {
    "title": "Theme Series",
    "url": "series.html",
    "type": "Series",
    "content": "Eight parts from the existing example site in reading order.",
    "context": "Prototype"
  },
  {
    "title": "Elements",
    "url": "article.html",
    "type": "Journal",
    "content": "Reading components including code, tables, notices and diagrams.",
    "context": "Prototype"
  },
  {
    "title": "Theme Series Part 1",
    "url": "series-article.html?part=1",
    "type": "Journal",
    "content": "Series reading example with complete contents and neighboring parts.",
    "context": "Prototype"
  },
  {
    "title": "Projects",
    "url": "projects.html",
    "type": "Project",
    "content": "Selected engineering work and supporting packages.",
    "context": "Prototype"
  },
  {
    "title": "Laravel In-app Purchase",
    "url": "case-study.html",
    "type": "Project",
    "content": "Creator and maintainer. Separate store packages and mock receipts for development.",
    "context": "Prototype"
  },
  {
    "title": "Google Play Billing",
    "url": "https://github.com/imdhemy/google-play-billing",
    "type": "Project",
    "content": "Google Play purchase and subscription integration in PHP. Repository.",
    "context": "Live destination"
  },
  {
    "title": "App Store IAP",
    "url": "https://github.com/imdhemy/appstore-iap",
    "type": "Project",
    "content": "App Store purchase and subscription integration in PHP. Repository.",
    "context": "Live destination"
  },
  {
    "title": "About Dhemy",
    "url": "about.html",
    "type": "About",
    "content": "Pragmatic backend engineering. Small steps, refactoring, feedback and contact.",
    "context": "Prototype"
  },
  {
    "title": "Plan, Code, Review: How I Use AI Agents Without Losing Control",
    "url": "https://imdhemy.com/blog/coding-agents/plan-code-review-how-i-use-ai-agents-without-losing-control.html",
    "type": "Journal",
    "content": "Keep AI-assisted changes small and engineering decisions explicit.",
    "context": "Live destination"
  },
  {
    "title": "AI Makes You Faster, Not Better",
    "url": "https://imdhemy.com/blog/generic/ai-makes-you-faster-not-better.html",
    "type": "Journal",
    "content": "Engineering fundamentals and judgment.",
    "context": "Live destination"
  },
  {
    "title": "Currying in JavaScript",
    "url": "https://imdhemy.com/blog/fp/currying-in-javascript.html",
    "type": "Journal",
    "content": "Sharpen Currying Skills Part 3. Currying and partial application.",
    "context": "Live destination"
  },
  {
    "title": "Write pure functions and eat your vegetables",
    "url": "https://imdhemy.com/blog/fp/write-pure-functions-and-eat-your-vegetables.html",
    "type": "Journal",
    "content": "Pure functions and functional programming.",
    "context": "Live destination"
  },
  {
    "title": "A Simple Currying Refactor: Remove Pass-Through Arguments",
    "url": "https://imdhemy.com/blog/fp/core-heuristic-pass-through-argument-elimination.html",
    "type": "Journal",
    "content": "Sharpen Currying Skills Part 4. Refactoring JavaScript.",
    "context": "Live destination"
  },
  {
    "title": "Predicate Functions in JavaScript",
    "url": "https://imdhemy.com/blog/fp/how-to-use-predicate-functions-in-javascript.html",
    "type": "Journal",
    "content": "Sharpen Currying Skills Part 2. Predicate functions.",
    "context": "Live destination"
  }
];

function collectSearchDocuments() {
  return prototypeDocuments.map((entry, order) => ({
    ...entry,
    order,
    normalizedTitle: normalizeSearchText(entry.title),
    searchText: normalizeSearchText(`${entry.title} ${entry.content} ${entry.context}`),
  }));
}

let searchDocuments;
try {
  searchDocuments = collectSearchDocuments();
} catch {
  searchDocuments = null;
}

function selectSearchResult(index, scroll = false) {
  const options = Array.from(searchResults.querySelectorAll('[role="option"]'));
  options.forEach((option, position) => option.setAttribute('aria-selected', String(position === index)));
  const selected = options[index];
  searchInput.removeAttribute('aria-activedescendant');
  if (selected) {
    searchInput.setAttribute('aria-activedescendant', selected.id);
    if (scroll) {
      selected.scrollIntoView({ block: 'nearest' });
    }
  }
}

function renderSearch() {
  searchResults.replaceChildren();
  searchResults.hidden = true;
  searchInput.setAttribute('aria-expanded', 'false');
  searchInput.removeAttribute('aria-activedescendant');
  searchClear.hidden = searchInput.value.length === 0;
  const query = normalizeSearchText(searchInput.value);
  if (!searchDocuments) {
    searchStatus.textContent = 'Search is unavailable. Browse the journal or close search to continue.';
    return;
  }
  if (query.length < 2) {
    searchStatus.textContent = query ? 'Type at least 2 characters to search.' : 'Search writing, projects, and About.';
    return;
  }

  const tokens = [...new Set(query.split(' '))];
  const matches = searchDocuments
    .filter((entry) => tokens.every((token) => entry.searchText.includes(token)))
    .map((entry) => ({
      ...entry,
      titleMatch: Number(entry.normalizedTitle.includes(query)),
      score: tokens.filter((token) => entry.normalizedTitle.includes(token)).length,
    }))
    .sort((left, right) => right.titleMatch - left.titleMatch || right.score - left.score || left.order - right.order);

  searchStatus.textContent = matches.length
    ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'}${matches.length > 8 ? ', showing the first 8' : ''}.`
    : 'No matches. Try another topic or browse the journal.';

  searchResults.hidden = matches.length === 0;
  searchInput.setAttribute('aria-expanded', String(matches.length > 0));
  matches.slice(0, 8).forEach((entry, index) => {
    const item = document.createElement('li');
    item.setAttribute('role', 'presentation');
    const link = document.createElement('a');
    link.className = 'search-result';
    link.id = `search-result-${index}`;
    link.setAttribute('role', 'option');
    link.setAttribute('aria-selected', 'false');
    link.tabIndex = -1;
    link.addEventListener('pointermove', () => selectSearchResult(index));
    link.href = entry.url;
    const meta = document.createElement('span');
    meta.className = 'search-result-meta';
    meta.textContent = [entry.type, entry.context].filter(Boolean).join(' · ');
    const title = document.createElement('span');
    title.className = 'search-result-title';
    title.textContent = entry.title;
    const excerpt = document.createElement('span');
    excerpt.className = 'search-result-excerpt';
    excerpt.textContent = entry.content.length > 140 ? `${entry.content.slice(0, 140).trimEnd()}…` : entry.content;
    link.append(meta, title, excerpt);
    item.append(link);
    searchResults.append(item);
  });
  selectSearchResult(0);
}

function closeSearch() {
  searchPanel.close();
}

function openSearch() {
  if (searchPanel.open) {
    searchInput.focus();
    return;
  }
  renderSearch();
  fitSearchToViewport();
  searchPanel.showModal();
  searchToggle.setAttribute('aria-expanded', 'true');
  searchInput.focus();
  searchInput.select();
}

searchToggle.hidden = false;
searchToggle.addEventListener('click', openSearch);
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !event.altKey) {
    event.preventDefault();
    openSearch();
  }
});
searchPanel.addEventListener('close', () => {
  searchToggle.setAttribute('aria-expanded', 'false');
  searchToggle.focus();
});
document.querySelector('.search-close').addEventListener('click', closeSearch);
searchInput.addEventListener('input', renderSearch);
document.querySelector('.search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  searchResults.querySelector('[aria-selected="true"]')?.click();
});
searchInput.addEventListener('keydown', (event) => {
  if (!['ArrowDown', 'ArrowUp'].includes(event.key)) {
    return;
  }
  const options = Array.from(searchResults.querySelectorAll('[role="option"]'));
  if (!options.length) {
    return;
  }
  event.preventDefault();
  const current = options.findIndex((option) => option.getAttribute('aria-selected') === 'true');
  const step = event.key === 'ArrowDown' ? 1 : -1;
  selectSearchResult(Math.max(0, Math.min(options.length - 1, current + step)), true);
});
searchClear.addEventListener('click', () => {
  searchInput.value = '';
  renderSearch();
  searchInput.focus();
});
searchPanel.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeSearch();
  }
});
searchPanel.addEventListener('click', (event) => {
  if (event.target !== searchPanel) {
    return;
  }
  const bounds = searchPanel.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
    closeSearch();
  }
});

// Keep the palette inside the visible area when a mobile keyboard shrinks it.
function fitSearchToViewport() {
  if (!window.visualViewport) return;
  searchPanel.style.maxHeight = `${Math.max(0, window.visualViewport.height - (parseFloat(getComputedStyle(searchPanel).marginTop) || 0) - 16)}px`;
  searchPanel.style.top = `${window.visualViewport.offsetTop}px`;
}
window.visualViewport?.addEventListener('resize', fitSearchToViewport);
window.visualViewport?.addEventListener('scroll', fitSearchToViewport);
fitSearchToViewport();
