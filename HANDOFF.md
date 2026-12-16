# Evercraft • 2026-12-16 • v0.0.4

[Play](https://bekw-code.github.io/Evercraft/) from main on Pages. Open index.html locally or use python3 -m http.server. HTTPS or localhost enables offline caching. Update the cache version and file list in sw.js with each release. A cached version may need a second reload after the worker updates.

Read AGENTS.md, README.md, DESIGN.md, SAVE_SCHEMA.md, CHANGELOG.md and ERRATA.md. src/world.js owns simulation and migration. src/game.js owns Phaser scenes. index.html boots local MIT Phaser 3.90. assets/rooms.webp and furniture.webp are new generated art sheets. docs/screens has touch test captures.

Verified node tests/world.cjs and Chromium touch emulation. Seeded test materials enabled all structures, all beds, a cottage, four decorations, rearrangement, sleep, workshop loom, stat allocation, perk selection and reload. Also tested active gear, storage, Recall, fullscreen-size layout changes, eating limits, export/import, malformed import and offline reload. Tested an old cached v0.0.3 installation upgrading to v0.0.4 locally. Movement checked from 270×540 and 480×215 through 1280×720. Actual Tank Mini hardware remains untested for this version.

Interiors are interactive room layouts. They use tap-to-place and fixed slots. Exterior building positions remain fixed, and outfits still share a walking sprite. Next playtest the XP pace, thumb reach, furniture layout and sleep rewards. Keep abundance generous and avoid weight and durability mechanics. Combat, escape, potions, agriculture, automation, vehicles, defenses, Two Legacies and New Game Plus remain future work.
