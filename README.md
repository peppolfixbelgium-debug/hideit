# HideIt

**Turn the web down.** HideIt is a privacy-first Chrome extension — a mixing desk for noisy pages. Click any distracting part of a page to mute it, and it stays silent the next time you visit. Hide rules stay on your device.

This repository contains:

- `extension/` — the Chrome extension
- `landing/` — the marketing site
- `docs/` — privacy policy, Chrome Web Store listing notes, and store screenshots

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
5. Pin HideIt, open a regular website, and click **Pick an element**.
6. Hover a page element, click to hide it, then reload the page to confirm it stays hidden.

Keyboard shortcut: `Alt+Shift+H`.

## Build the landing page

```bash
cd landing
npm install
npm run build
npm run preview
```

The hosted privacy policy is available at `/privacy`.

For Vercel, set the project **Root Directory** to `landing`. `landing/vercel.json` rewrites direct `/privacy` visits to the app.

## Package the extension for the Chrome Web Store

```bash
cd extension
npm install
npm run package:cws
```

This builds `extension/dist` and writes `extension/hideit-chrome-web-store.zip`. The zip root contains `manifest.json`, ready for Chrome Web Store upload. Store screenshots live in [docs/store-assets](docs/store-assets).

Use the listing copy in [docs/CHROME_WEB_STORE.md](docs/CHROME_WEB_STORE.md). Point the store privacy policy field at the hosted `/privacy` page.

## Going Live with Billing & VAT

The public landing page stays consumer-clean until you add these optional Vercel environment variables. Empty values render nothing — no placeholder legal text.

In the Vercel project for `landing/`, add:

| Variable | Purpose |
| --- | --- |
| `VITE_CHROME_STORE_URL` | Chrome Web Store listing URL. When set, every **Add to Chrome** button opens the store. When empty, the site keeps the Coming Soon state. |
| `VITE_PRO_CHECKOUT_URL` | Lemon Squeezy or Paddle checkout URL. When set, the Pro card shows **Get Pro** and opens checkout. When empty, the card stays **Pro launching soon**. |
| `VITE_COMPANY_NAME` | Legal operator name shown in the footer and `/privacy` when filled in. |
| `VITE_VAT_NUMBER` | VAT number shown with the company name when filled in. |
| `VITE_BILLING_EMAIL` | Billing contact email shown with the company details when filled in. |

Then redeploy. Direct visits to `/privacy` work through the SPA rewrite in `landing/vercel.json`.

For a store build of the extension, set these optional variables before `npm run package:cws`:

| Variable | Purpose |
| --- | --- |
| `VITE_LEMONSQUEEZY_STORE_ID` | Enables live Lemon Squeezy license activation in Settings. A network request is made only when the user clicks **Activate License**. |
| `VITE_PRO_CHECKOUT_URL` | Shows a **Get Pro** link in extension Settings. |

See `landing/.env.example` and `extension/.env.example`.

## Privacy

HideIt stores hide rules locally in the browser. The free product does not include analytics or telemetry. A network request is made only if you click **Activate License**. See [docs/PRIVACY_POLICY.md](docs/PRIVACY_POLICY.md).
