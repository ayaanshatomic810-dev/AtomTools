# ATAF AtomTools

A fast, zero-dependency collection of **100+ free web tools** organized across 14 categories (Math, Text, Writing, Converters, Time, Generators, Color, Developer, Web, School, Finance, Images, Everyday, and Fun).

## Features
- **Instant Search & Filtering:** Search across all tools or filter by category, Favorites, and Recently Used.
- **Offline Support (`sw.js`):** Service Worker caches all HTML, CSS, JS, and PWA assets for instant offline usage.
- **Zero-Download Saves (`storage.js`):** Favorites, recent tools, themes, and saved tool data persist automatically in `localStorage`, with one-click clipboard Save Codes to sync across devices without files or a database.
- **Multi-Page Experience:** Includes dedicated `about.html` and custom `404.html` pages synced with the user's theme.
- **Dark & Light Themes:** Automatic theme persistence across every page.

## Project File Structure
- `index.html` — Main tool catalog and interactive workspace
- `about.html` — Project overview, privacy model, and offline feature summary
- `404.html` — Custom branded error page for missing routes
- `style.css` — Responsive grid, theme variables, and workspace styling
- `tools-data.js` — Categories list and 100+ tool metadata entries
- `storage.js` — In-browser auto-save and clipboard sync code manager
- `script.js` — Search/filter engine, favorites/recents persistence, and tool workspace logic
- `sw.js` — Service Worker for offline caching
- `manifest.json` — Progressive Web App (PWA) configuration
- `sitemap.xml` & `robots.txt` — Search engine crawler and indexing files
