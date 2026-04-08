# YouTube Shorts Blocker

A lightweight browser extension that hides all YouTube Shorts content so you can focus on regular videos.

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

---

## Features

- Removes the **"Shorts" tab** from the YouTube sidebar
- Hides **Shorts sections** on the homepage
- Hides **Shorts cards** in search results
- Hides the **"Shorts" filter chip** in search filters
- **Redirects** any `/shorts/` URL back to the YouTube homepage
- Works in real time with YouTube's dynamic page navigation

---

## Installation

### Chrome

1. Download or clone this repository
2. Go to `chrome://extensions`
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked**
5. Select the `youtube-shorts-blocker` folder
6. The extension icon will appear in the toolbar

### Opera

1. Download or clone this repository
2. Go to `opera://extensions`
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked**
5. Select the `youtube-shorts-blocker` folder

### Edge

1. Download or clone this repository
2. Go to `edge://extensions`
3. Enable **Developer mode** (left sidebar toggle)
4. Click **Load unpacked**
5. Select the `youtube-shorts-blocker` folder

### Firefox

> **Note:** Firefox does not fully support Manifest V3. The extension can be loaded temporarily for testing.

1. Go to `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on**
3. Select the `manifest.json` file inside the folder
4. The extension will be active until Firefox is closed

For permanent installation, the extension would need to be signed via [addons.mozilla.org](https://addons.mozilla.org).

### Other Browsers

Search for **"load unpacked extension [your browser name]"** — most Chromium-based browsers follow the same steps as Chrome.

---

## Usage

Click the extension icon in the toolbar to open the popup. Use the toggle to enable or disable blocking instantly.

---

## How It Works

The extension injects a content script (`content.js`) into every YouTube page that:

1. **Injects CSS** to hide Shorts-related DOM elements (sidebar tab, homepage shelves, search result cards)
2. **Redirects** the user if they navigate to a `/shorts/` URL
3. **Removes elements by text** (e.g. "Shorts" filter chips) that cannot be targeted by CSS alone
4. **Observes DOM mutations** to handle YouTube's single-page app navigation — reapplying rules whenever the page content changes

The blocking state is persisted via `chrome.storage.sync` and can be toggled at any time from the popup.

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you'd like to change.

---

## License

[MIT](LICENSE)
