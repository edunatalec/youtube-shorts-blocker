let isEnabled = true;
let styleElement = null;
let debounceTimer = null;

const SHORTS_CSS = `
  /* Applied via JS to text-matched elements (chips, filters, shelves) */
  .yt-shorts-hidden {
    display: none !important;
  }

  /* "Shorts" tab in the sidebar menu */
  ytd-guide-entry-renderer a[title="Shorts"],
  ytd-guide-entry-renderer a[href="/shorts"],
  ytd-mini-guide-entry-renderer a[title="Shorts"],
  ytd-mini-guide-entry-renderer a[href="/shorts"],
  #endpoint[title="Shorts"],
  a[title="Shorts"][href="/shorts"],

  /* Shorts shelf on the homepage */
  ytd-reel-shelf-renderer,
  ytd-rich-shelf-renderer[is-shorts],
  ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),

  /* Individual Shorts cards */
  ytm-shorts-lockup-view-model-v2,
  ytm-shorts-lockup-view-model,
  ytd-short-shelves-container-renderer,
  ytd-shorts-lockup-view-model-v2,
  ytd-shorts-lockup-view-model,
  yt-lockup-view-model[is-short],
  ytd-compact-video-renderer[is-shorts],

  /* Shorts banner / promo */
  ytd-banner-promo-renderer[shorts],

  /* "Shorts" filter in the search Filters panel
     sp=EgIQCQ is YouTube's internal URL parameter for the Shorts filter */
  ytd-search-filter-renderer:has(a[href*="sp=EgIQCQ"]),

  /* Shorts notifications */
  ytd-notification-renderer:has(a[href*="/shorts/"]) {
    display: none !important;
  }
`;

function injectStyles() {
  const existing = document.getElementById('yt-shorts-blocker-style');
  if (existing) existing.remove();

  styleElement = document.createElement('style');
  styleElement.id = 'yt-shorts-blocker-style';
  styleElement.textContent = SHORTS_CSS;
  (document.head || document.documentElement).appendChild(styleElement);
}

function removeStyles() {
  if (styleElement) {
    styleElement.remove();
    styleElement = null;
  }
  const existing = document.getElementById('yt-shorts-blocker-style');
  if (existing) existing.remove();

  document.querySelectorAll('.yt-shorts-hidden').forEach((el) => {
    el.classList.remove('yt-shorts-hidden');
  });
}

function redirectIfOnShortsPage() {
  if (!isEnabled) return;

  if (location.pathname.startsWith('/shorts')) {
    location.replace('https://www.youtube.com/');
  }
}

function removeShortsByText() {
  if (!isEnabled) return;

  // "Shorts" chip in the search quick-filter bar
  document.querySelectorAll('yt-chip-cloud-chip-renderer').forEach((chip) => {
    if (chip.innerText.trim().toLowerCase().includes('shorts')) {
      chip.classList.add('yt-shorts-hidden');
    }
  });

  // "Shorts" entry in the search Filters panel
  document.querySelectorAll('ytd-search-filter-renderer').forEach((filter) => {
    if (filter.innerText.trim().toLowerCase().includes('shorts')) {
      filter.classList.add('yt-shorts-hidden');
    }
  });

  // Shorts grid shelf in search results
  document.querySelectorAll('grid-shelf-view-model').forEach((el) => {
    const h2 = el.querySelector('yt-section-header-view-model h2');
    if (h2 && h2.innerText.trim().toLowerCase().includes('shorts')) {
      el.classList.add('yt-shorts-hidden');
    }
  });
}

function applyAll() {
  if (!isEnabled) return;

  injectStyles();
  redirectIfOnShortsPage();
  removeShortsByText();
}

const observer = new MutationObserver(() => {
  if (!isEnabled) return;

  if (!document.getElementById('yt-shorts-blocker-style')) {
    injectStyles();
  }

  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    removeShortsByText();
  }, 150);
});

document.addEventListener('yt-navigate-finish', () => {
  if (isEnabled) applyAll();
});

document.addEventListener('DOMContentLoaded', () => {
  if (isEnabled) applyAll();
});

applyAll();

function init(enabled) {
  isEnabled = enabled;
  observer.disconnect();

  if (isEnabled) {
    applyAll();
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  } else {
    removeStyles();
  }
}

chrome.storage.local.get(['shortsBlockerEnabled'], (result) => {
  const enabled = result.shortsBlockerEnabled !== false;

  init(enabled);
});

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === 'SET_ENABLED') {
    init(message.enabled);
  }
});
