# Evercraft • 2026-12-15 • v0.0.2

[Play](https://bekw-code.github.io/Evercraft/) from main on Pages. Run locally by opening index.html or serving the repo with python3 -m http.server. For browser caching, use HTTPS or localhost. Bump the cache name in sw.js for each release and close old tabs to activate updates.

Read AGENTS.md and README.md first. index.html boots local MIT Phaser 3.90 in vendor/. src/world.js owns simulation and saves. src/game.js owns scenes, controls and presentation. assets/*.webp contain original generated stage art and a sprite sheet. Earlier experimental meadow SVGs remain unused. See DESIGN.md and SAVE_SCHEMA.md for mechanics and migration.

Verified locally with node tests/world.cjs and Chromium touch emulation. A seeded prototype save migrated, then touch travel, harvesting, knife crafting, fullness, sleep, offline reload, file export, malformed import, new world and valid restore passed. Checked movement after resizing across 270×540, 600×270, 480×215, 320×580, 360×740 and 1280×720 CSS pixels. Also started the field from file offline. Keyboard shortcuts and a live status region exist. Screen reader usability, actual Tank Mini performance, Android file pickers and fullscreen still need physical testing.

Next check thumb reach and art scale on hardware. One wizard animation represents every outfit. Additional clothing art, starter tool differences, cave, agriculture, real-time production, automation, vehicles, defense, Two Legacies, New Game Plus and challenge mode remain future work. Preserve the Fifty Oil Drum Doctrine, persistent home and no durability.
