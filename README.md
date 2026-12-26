# HideIt

HideIt is a privacy-first Chrome extension that lets you click any distracting part of a page and keep it hidden the next time you visit. Hide rules stay on your device.

This repository contains:

- `extension/` — the Chrome extension
- `landing/` — the marketing site
- `docs/` — privacy policy and Chrome Web Store listing notes

## Build the extension

```bash
cd extension
npm install
npm run build
```

The unpacked build is written to `extension/dist`.

## Load HideIt in Chrome

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked**.
4. Choose the `extension/dist` folder.
5. Pin HideIt, open a regular website, and click **Start Click-to-Hide**.
6. Hover a page element, click to hide it, then reload the page to confirm it stays hidden.

Keyboard shortcut: `Alt+Shift+H`.

## Build the landing page

```bash
cd landing
npm install
npm run build
npm run preview
```

For Vercel, set the project **Root Directory** to `landing`.

## Privacy

HideIt stores hide rules locally in the browser. The free product does not include analytics, telemetry, or external network calls. See [docs/PRIVACY_POLICY.md](docs/PRIVACY_POLICY.md).
