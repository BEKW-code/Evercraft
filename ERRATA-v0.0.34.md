# Evercraft • 2026-12-22
1. Earlier builds left old display objects registered during redraw. Now destroy children and batch walking saves. Synthetic 50,000-tile save passed. Browser memory trend remains open for playtesting.
2. Nega palette and ores used WebGL tint on Canvas. Added Canvas palettes and separate sprites. Added missing mining swing triggers for all three ores. Trigger tests passed.
3. Offline cache remained at 0.0.31 and ignored query versions. Updated asset list, changed navigation to network-first with offline fallback and exact script keys. Verify upgrade on previously cached devices.
4. Mantle progression trivialized early Nega encounters. Quadrupled costs and halved per-rank gains rounded down, minimum one. Existing ranks retained, excess current HP, MP and stamina capped on migration. Balance needs playtesting.

Report issues at https://github.com/BEKW-code/Evercraft/issues with version, device, location and steps.