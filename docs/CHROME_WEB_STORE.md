# Chrome Web Store listing

## Title

HideIt — Permanent Element Hider

## Short description

Hide banners, popups, and sidebars with a click. HideIt remembers each site and keeps your choices on your device.

Character count: 114

## Category

Productivity

## Language

English

## Detailed description

HideIt helps you keep the web readable.

Turn on click-to-hide, hover the part of the page you do not want, and click. HideIt tucks that element away and remembers the choice for that website. When you come back later, the same clutter stays hidden.

What you can do with HideIt Free:

- Click to hide banners, popups, sidebars, and other page clutter
- Keep a separate hide list for each website
- Undo the last hide
- Show everything again with one click
- Review, pause, or delete saved items from the popup or Settings
- Use a light, dark, or system theme
- Start picker mode with Alt+Shift+H

Privacy:

HideIt is local by default. Your hide rules stay in your browser. The free product does not include analytics, telemetry, or an account. If you activate a Pro license, HideIt contacts the license service only after you click Activate License.

HideIt Pro, coming later and strictly opt-in, is planned to add cloud sync, custom selectors, export and import, site profiles, and a license key unlock.

## Single purpose

HideIt’s single purpose is to hide user-selected elements on websites and re-apply those hide choices when the user returns.

## Permission justifications

### activeTab

Used when the user opens HideIt or starts click-to-hide from the current tab, so the extension can talk to that page and begin picker mode.

### scripting

Used to run HideIt’s page helper on the current tab if it is not already available, including after the user starts click-to-hide.

### storage

Used to save hide rules, per-site lists, theme preference, and the global on/off switch in local browser storage. This data stays on the device.

### Host permissions for http://*/* and https://*/*

HideIt’s core promise is that a hidden element stays hidden when the user revisits the same website, including pages that load extra content after the first paint. That requires HideIt to run automatically on http and https pages so saved rules can be applied without asking the user to start picker mode again. HideIt does not use this access to collect browsing history or page content for any remote service.

Optional host permissions were considered. They would stop saved rules from re-applying until the user granted access again for each site, which would break the “permanent” hide behavior people expect. Broad http/https access is therefore requested up front and used only to apply the user’s own hide rules.

## Optional license permission

If you click Activate License, HideIt may ask for permission to contact the license service at that moment. This permission is optional and is not requested during normal hiding.

## Remote code

HideIt does not load or execute remote code.

## Data usage disclosure

- HideIt does not collect or transmit user data off the device in the free product.
- HideIt does not sell user data.
- HideIt does not use data for advertising or credit decisions.
