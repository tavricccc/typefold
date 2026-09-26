# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People using Chrome who want to change how web pages read, including readers of Traditional or Simplified Chinese and people who read code. This audience is inferred from the README; no narrower audience has been confirmed.

## Product Purpose

Typefold is a Manifest V3 Chrome extension for choosing body and monospace font fallbacks across websites. Users can apply profiles globally and pause Typefold on individual sites.

## Positioning

Typefold bundles offline fonts, can use installed system fonts, and can import local font files while protecting common icon elements and icon fonts from replacement. These capabilities are described in the README and implementation.

## Operating Context

The extension is loaded unpacked through `chrome://extensions`. Its popup switches profiles and the current site's state; its options page manages profiles, fonts, and paused sites.

## Capabilities and Constraints

- Bundled fonts: HarmonyOS Sans TC and SC, Inter Variable, and JetBrains Mono Variable.
- Local imports: WOFF2, WOFF, TTF, and OTF, limited to 25 MB per file and stored in IndexedDB.
- MiSans is supported when the user supplies the file; it is excluded from the repository because of its license.
- The extension has `storage`, `tabs`, `fontSettings`, and `unlimitedStorage` permissions, plus HTTP and HTTPS host access. It does not send external requests or collect browsing data, per the README. Settings use `chrome.storage.sync`, so Chrome may sync them through the signed-in browser account.
- The website must be static, served from its root on GitHub Pages, and kept outside the extension ZIP build. This is confirmed by the current task.

## Brand Commitments

The name Typefold, existing icon, product UI, and bundled fonts are existing assets. The extension interface uses a restrained neutral palette with a dark green enabled state.

## Evidence on Hand

`README.md`, `manifest.json`, `src/ui.css`, `popup.html`, `options.html`, `assets/icons/`, and `fonts/`. No Chrome Web Store listing, user testimonials, adoption numbers, or performance measurements are present in the repository.

## Product Principles

- Make each font choice visible and reversible.
- Keep imported and bundled fonts available offline.
- Respect each site's functional icons and allow per-site exceptions.
- Describe permissions and installation accurately.
