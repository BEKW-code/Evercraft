# Evercraft • 2026-12-16 • v0.0.3

[Play](https://bekw-code.github.io/Evercraft/) from main on Pages. Open index.html locally or use python3 -m http.server. HTTPS or localhost enables offline caching. Update the cache version and file list in sw.js with each release. A device running a cached older version may need a reload after its worker updates.

Read AGENTS.md, README.md, DESIGN.md, SAVE_SCHEMA.md, CHANGELOG.md and ERRATA.md. src/world.js owns simulation and migration. src/game.js owns Phaser scenes. index.html boots local MIT Phaser 3.90. assets/build.webp and gear.webp are new original generated sprite sheets. Earlier meadow SVGs remain unused.

Verified node tests/world.cjs and Chromium touch emulation. Seeded test supplies supported construction of all four structures, tailoring, fine axe equip, chest deposits and withdrawals, map zoom and Recall. Inspected portrait 270×540 and landscape 480×215 menus. Tested old cached build replacement and schema migration locally. Physical Tank Mini feedback was positive for v0.0.2. This release still needs physical testing. One shared animated wizard represents all clothing. Buildings have fixed home positions. Map history starts at migration.

Next check storage and gear ergonomics on hardware. Future combat should call Recall as an escape. Potions, combat, cave, agriculture, automation, vehicles, defenses, Two Legacies, New Game Plus and challenge mode remain deferred. Keep the Fifty Oil Drum Doctrine.
