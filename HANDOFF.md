# Evercraft • 2026-12-16 • v0.0.5

[Play](https://bekw-code.github.io/Evercraft/) from main on Pages. Open index.html locally or use python3 -m http.server. HTTPS or localhost enables offline caching. Update the cache version and file list in sw.js with each release. A cached version may need a second reload after the worker updates.

Read AGENTS.md, README.md, DESIGN.md, SAVE_SCHEMA.md, CHANGELOG.md and ERRATA.md. src/world.js owns simulation and migration. src/game.js owns Phaser scenes. index.html boots local MIT Phaser 3.90. assets/rooms.webp and furniture.webp are new generated art sheets. docs/screens has touch test captures.

assets/mill.webp contains original generated resource, intermediate and station sprites. See README for the route. Keep the new evercraft-v4 slot separate from historical saves.

Run node tests/world.cjs and node tests/journey.cjs. The latter walks five fresh worlds through a fine axe with normal actions and checks save round trips. These automated routes return home frequently. Their turn counts are a comparison baseline, not predicted player times.

Verified both suites, a cached v0.0.4 to v0.0.5 update with the old save intact, and Chromium touch emulation at 270×540. Replayed the journey between touch checks for workshop construction, blocked upgrades, artisan upgrade, fine axe, bag pages and offline resume. Inspected 480×215 landscape menus. Actual Tank Mini hardware still needs a player test.

Next test whether players find the spindle, whether the first lumber feels earned and whether the outcrop supply encourages exploration. Part two includes upgrading or reclaiming old tools and deeper furniture progression. Keep inventory weightless and skip durability. Farming, combat, automation and vehicles remain future systems.
