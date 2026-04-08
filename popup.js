const toggle = document.getElementById('toggle');
const status = document.getElementById('status');

function updateUI(enabled) {
  toggle.checked = enabled;
  if (enabled) {
    status.textContent = '🚫 Shorts blocked';
    status.className = 'status-badge on';
  } else {
    status.textContent = '✅ Shorts visible';
    status.className = 'status-badge off';
  }
}

chrome.storage.local.get(['shortsBlockerEnabled'], (result) => {
  const enabled = result.shortsBlockerEnabled !== false;
  updateUI(enabled);
});

toggle.addEventListener('change', () => {
  const enabled = toggle.checked;
  updateUI(enabled);
  chrome.storage.local.set({ shortsBlockerEnabled: enabled });

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0] && tabs[0].url && tabs[0].url.includes('youtube.com')) {
      chrome.tabs
        .sendMessage(tabs[0].id, {
          type: 'SET_ENABLED',
          enabled: enabled,
        })
        .catch(() => {});
    }
  });
});
