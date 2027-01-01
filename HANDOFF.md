# Evercraft • 2026-12-17 • v0.0.27

[Play](https://bekw-code.github.io/Evercraft/) from main on Pages. Open index.html locally or use python3 -m http.server. HTTPS or localhost enables offline caching. Update the cache version and file list in sw.js with each release. A cached version may need a second reload after the worker updates.

Read AGENTS.md, README.md, DESIGN.md, SAVE_SCHEMA.md, CHANGELOG.md and ERRATA.md. src/world.js owns simulation and migration. src/game.js owns Phaser scenes. index.html boots local MIT Phaser 3.90. assets/rooms.webp and furniture.webp are new generated art sheets. docs/screens has touch test captures.

assets/mill.webp contains original generated resource, intermediate and station sprites. See README for the route. Keep the new evercraft-v4 slot separate from historical saves.

Run node tests/world.cjs and node tests/journey.cjs. The latter walks five fresh worlds through a fine axe with normal actions and checks save round trips. These automated routes return home frequently. Their turn counts are a comparison baseline, not predicted player times.

Verified both suites, a cached v0.0.4 to v0.0.5 update with the old save intact, and Chromium touch emulation at 270×540. Replayed the journey between touch checks for workshop construction, blocked upgrades, artisan upgrade, fine axe, bag pages and offline resume. Inspected 480×215 landscape menus. Actual Tank Mini hardware still needs a player test.

For v0.0.6, test pacing after the cost increase and whether players find the spindle, whether the first lumber feels earned and whether the outcrop supply encourages exploration. Part two includes upgrading or reclaiming old tools and deeper furniture progression. Keep inventory weightless and skip durability. Farming, combat, automation and vehicles remain future systems.

v0.0.6 continues schema 4. Both Node suites passed with no equip calls in the journey. Five fresh runs to the fine axe required 258–260 harvests. Compared all 35 prices against v0.0.5 for Thrift ranks 0–9. Chromium touch emulation covered workshop upgrades, a fine axe, offline reload, 270×540 portrait and 480×215 landscape. Check on physical hardware during playtesting.

## v0.0.7 • Provisions
This release used evercraft-v5 with schema 4 fallback. See SAVE_SCHEMA.md. Run node tests/inventory.cjs alongside world and journey. All three passed, including five fresh fine-axe routes. Chromium emulation covered 270×540 portrait and 480×215 landscape, migrating a previous build save, touch selection of mushrooms, shore refill and offline reload. Physical device testing remains open. Watch discoverability of the pack heading and refill controls. Later water quality, cooking and multiple copies of a vessel type remain future work.

## v0.0.8 • The first metals
Current save key is evercraft-v6. Run node tests/world.cjs, node tests/inventory.cjs, node tests/journey.cjs and node tests/metals.cjs. All passed. The metals test uses fixtures for travel and nonmetal supplies after a fresh artisan journey. Chromium mobile emulation covered migration from v5, mining, timed notices, forge navigation, portrait 270×540, landscape 480×215 and offline reload. Physical Tank Mini testing and a full manual ore progression run remain open. Watch fuel costs and pack pressure. Terrain editing and farming remain future work.

## 2026-12-16 • v0.0.9

Current build v0.0.9, evercraft-v7. See README for new progression. Run all five tests/*.cjs with Node. All passed. cook.cjs supplies materials after a normal journey. Chromium checked categories at 270×540, 480×215 and 900×600, touch selection, campfire crafting with supplied materials, bag paging and offline reload. Physical devices and an unaided full metal journey remain untested. Watch small landscape tap targets and resource costs.


## v0.0.10 • 2026-12-16

Current save key evercraft-v8. Run all six tests/*.cjs with Node. All passed, including chest capacity, split crafting, copper equipment and migration. Local Chromium at 270×540 passed touch deposit, reload, retrieval and discard cancellation and confirmation. No physical device test.

## v0.0.11 • 2026-12-16
Use evercraft-v8. Run all seven tests/*.cjs. Fresh start pond at (7,0), west bank at (3,0). Verify direct drinking, fill and detours. Old saves freeze previously surveyed water. Shore stamina tuning remains open. All seven suites passed locally. Chromium 270×540 touch emulation with supplied tools checked mining, chopping, cutting, repeat input and blocked movement. Physical device and public deployment unverified.

## v0.0.12 • 2026-12-16
Current key evercraft-v9. Run all nine tests/*.cjs with Node. Local simulation, storage, migration and frame routing passed. Inspected reduced sprites. Local Chromium executable missing and cloud browser could not reach local preview. Verify actual field, bag, map and craft screens on device. The swing origin is deferred. New sheets are assets/highlands.webp and assets/hoes.webp.

## v0.0.13 • 2026-12-16
Keep evercraft-v9. Run node on every tests/*.cjs. All 11 passed, including batch parity and simulated menu handlers at 270×540, 480×228 and 1280×800. Chromium launcher lacks its binary. Verify text, taps, updated cache and save on device.

## v0.0.14 • 2026-12-16
Current slot evercraft-v10. The original workshop ID remains. Run every tests/*.cjs with Node. 12 suites passed locally, including supplied-material Craft House progression, save migration, copper pick discard regression, nutrition, menu routes and batch parity. Rendered the seven new icons with a canvas harness. Live browser and physical touch review pending. Alchemy and enchantment stations await recipe design. Use GitHub Pages for playtesting.

## v0.0.15 • 2026-12-16
Main playtest uses schema 10 with optional fight HP. World.act accepts an optional fifth argument for deterministic encounter tests. Legacy harvest fixtures use tests/peace.cjs. Run all tests/*.cjs. The 12 existing suites and tests/mimics.cjs passed locally. Battle scene handlers were exercised with mock drawing and tween APIs at 270×540, 480×228 and 1280×800. Chromium executable missing. Verify actual animation timing, touch, resume, cache refresh and difficulty on device. Recipes for enchantments and potions remain open.

## v0.0.16 • 2026-12-16
Schema 10 unchanged. Quick eat ranks prepared meals. I then F opens Food. Node suites cover recovery priority, combat, cooldown and manual selection at three viewport sizes with mocked rendering. Physical touch review pending.

## v0.0.17 • 2026-12-16
Write evercraft-v11 with fallback through v4. tests/flasks.cjs uses supplied ingredients after the journey and checks old saves, exact bills, pond filling, storage and 70 drinks. Node checks include menu geometry with mocked rendering. Physical touch and live icon appearance remain unverified.

## v0.0.18 • 2026-12-16
Write evercraft-v12. Run tests/*.cjs with Node. tests/bees.cjs covers four biomes, save migration, full packs, queen rolls, defeat, regrowth, storage, nutrition and daily collection. Menu tests use mock rendering. Inspect visual timing and touch on device. Future ideas include bee protection and permanently removable sand pits and thorn bushes.

## v0.0.19 • 2026-12-17
Run node tests/terrain.cjs for both regions, stone crafting without stations, shovel selection, costs, legacy positions and persistence. The 14 local Node scripts including the journey and menu checks completed. Physical touch and live rendering need review. Current slot remains evercraft-v12 with terrainVersion 1.

## v0.0.20 • 2026-12-17
All 18 Node scripts exited successfully, including five new journeys, inventory migration, prices and art routing. Inspected the packed atlas at reduced size. The local Chromium executable was missing and the remote browser could not connect to localhost. Check the Craft House at 0,0, rooms, pack, crafting tabs, touch controls and offline reload in a browser. Save key unchanged.

## v0.0.21 • 2026-12-17
Run all 19 Node scripts. Local pass includes tests/flora.cjs for biome, spacing, persistence, migration, storage, full pack and regrowth. tests/art.cjs checks inventory and crafting routes. Inspect brambles and wet sand against the live forest, map discovery and rare plants at touch size. No recipe uses the collectibles yet.

## v0.0.22 • 2026-12-17
All 19 local Node scripts passed. tests/mimics.cjs checks the 1.25% threshold. tests/flora.cjs verifies safe rare harvests. No save migration.

## v0.0.23 • 2026-12-17
Run node tests/traversal.cjs, tests/terrain.cjs and the other Node scripts. Nineteen local scripts exited successfully including peace.cjs (helper), five fresh fine-axe journeys, menu geometry, ore rewards and migration. Also checked seven positions and encounters generated using the actual v0.0.22 world module. No full unaided run to Windlands. Local Chromium binary missing and remote browser unable to access localhost. Check visuals on device at home, craft menus, borders and ice, plus held movement and offline reload. Cleats reuse a tinted fittings icon, ice combines existing art and highlights. Review readability at Tank Mini size. Tune thorn damage, cleat price and stone yield after field reports.

## v0.0.24 • 2026-12-17
Checked 25 worlds from d7765cf for save migration and one Meadow flower each. Run all tests/*.cjs with Node. Check new canvas art beside the original frames at home, in the Craft House, field, map and bag on Tank Mini. Local Chromium executable missing, so visual comparison, touch play and offline refresh remain unverified. Test the 50-ingot grind in an unaided run. Alchemy and enchantment recipes remain future work.

## v0.0.25 • 2026-12-17
Verify natural discovery on device. No forced encounter or location hint. Node simulation checks include new worlds, defeat, recall, victory and persistence. The Chromium launcher lacks its executable. Check Spike's first-pass canvas art beside the original sprites, map markers, touch, offline reload and combat balance on hardware. Gale Talon uses the feather icon. Music deferred.

## v0.0.26 • 2026-12-17
Run every tests/*.cjs. New guardians.cjs verifies modest-level guardian victories with crafted metal equipment, defeat/recall, two-drop reservation, exact amulet price, chest-based crafting, equip/unequip/storage, Spike-specific immunity and persistent victory. Also verified 20 real v0.0.25 saves and a legacy full-pack Gale fight. Guardian and amulet art uses the existing canvas icon system. Local Chromium binary unavailable. Check live crafting/gear visuals, combat art and mobile sizes. Guardian difficulty is provisional pending unaided playtesting. No post-Spike biome or soundtrack implemented.

## v0.0.27 • 2026-12-17
All 21 Node test scripts passed. Guardian fixtures yielded eight strikes each in the tested copper/iron routes with limited carried prepared meals. Tested half-health iron defeat at level 4 and minimum four strikes on Winter Widow with feast up through level 1,000. New atlas visually compared against the actual wizard and workshop sprites at 140/48 px, respectively; frame routing tested. The local Chromium launcher lacks /usr/lib/chromium/chromium, so live browser rendering and hardware acceptance remain open. Preserve the original wizard and building art. Recheck the active player save and physical phone after the cache update.

## v0.0.28 • 2026-12-18 • Earned Progression
Balance pass: guardian damage 20/36/52, mimic coefficient 1.35, tree chops Meadow/Forest/Tundra/Windlands 2/3/4/5, ore strikes 6 copper/8 iron, iron ore yields 2/3 with copper/iron picks, all use-based bonuses preserved. Raw food 5 HP, jam 15, jelly/stew 20, bread 30, berry bread 40, pie 50. Iron flask bill 500 base (1,000 actual before Thrift), 50 sips; copper unchanged. Keep evercraft-v12 and schema 12 with harvestVersion 1. All 22 local Node scripts passed, including the new balance.cjs checks for each chop and mimic interruption, mining, food, migration and flask. Guardian fixtures use pre-fed prepared builds with HP investment, and still test level-4 half-health defeat and high-level attack bounds. No new art; frame routes checked against the unchanged repository atlas. Physical device, live Pages deployment, offline reload and unaided late-game grind require playtesting. Check the title version after refresh.

## v0.0.29 • 2026-12-18 • Nega World
Playable post-Spike increment. Defeat Spike or resume a previously victorious save, return home and enter the portal. Open the Mantle through Menu, Bag Gear, N, or enchantment table. 65 independent resource paths, quadratic bills, inherited clothing, lining and earned amulet protection. World Two has independent map fields and separate seed channel. Nether Meadow copper/iron; Rotwood silver; Ash Tundra gold; Howling Barrens platinum; build picks through World One furnace + artisan. Return via origin or Recall, defeat returns at 1 HP. Toxic raw forage and ash honey, charcoal filtration and alchemy meals are active. Nega guardians have distinct rewards and recorded victory. Tinted existing artwork is an intentional reskin of approved resources and guardians; no new dedicated finished atlas. Continuous weather/status effects, exotic basic resource chains, farming and World Three deferred. Use evercraft-v13 with v12 fallback and schema 12/worldVersion 1. All 24 local Node test scripts passed. Nega tests earn silver/gold/platinum from actual gathered ore after a supplied-material World One fixture defeats Spike; locations are set deterministically for the long-distance test, not an unaided expedition. Checks unprepared half-health defeat, Mantle costs and inherited slots, cross-world persistence, toxic food/water, late prepared victories (including Nega Spike), projected safe return and invalid import. Also migrated 20 actual v0.0.28 fresh saves and one previously victorious v0.0.28 save fixture. Mantle UI test covers 270×430, 270×540, 480×228 and 1280×800. Local Chromium binary remains missing; physical playtest, public Pages and offline refresh need player confirmation.


## v0.0.30 • 2026-12-19 • Iron Age alchemy

At the Alchemy bench or Craft → Alchemy, each single brew drains 20 sips from a carried full copper flask and keeps the vessel. Health uses 250 berries and 250 mushrooms for 75 HP. Mana uses 250 snowberries and 250 wild roots for 50 MP. Fixed ingot costs are 250 copper and 500 iron, with existing parts costs and capacities unchanged. Tap a potion in Pack or use P in battle, then 1 for health or 2 for mana. Back or Escape cancels for free. Drinking takes a turn including the normal counterattack. No consumption at full stat. Mantle paths start at one potion for five matching max points.

18 Node scripts passed including tests/potions.cjs. Battle handlers stub-rendered at 270×430, 480×228 and 1280×800. Verify live Pages refresh, tinted flask art and touch on device. No new art files.


## v0.0.31 • 2026-12-19 • Direct battle potions

Tap HP or MP on the combat bar or press 1 or 2 respectively. Counts total all carried doses of each type. Empty or full-stat controls are disabled. Combat uses the highest base restoration for the chosen stat from the pack, even for small deficits. No chest access or automatic substitution between stats. Successful use still takes one turn. Map use remains item-specific in Pack. No new tiers, recipes, balance or save changes.

All 18 local Node scripts passed. Battle handlers simulated at 270×430, 480×228 and 1280×800. Test-only higher tiers verified selection and fallback. Physical device rendering and live Pages cache unverified.


## v0.0.35 • 2026-12-22
World Two material gates now mirror the traversal progression. See DESIGN for required sickles/shovel and first-pass encounter odds. Existing cleared paths, resources, Mantle ranks, portal progression and save key remain intact. Nega landscapes and real forged tool tiers share the earlier KAN pixel-art vocabulary rather than tint-only silhouettes.
Verification: new tests/nega-hazards.cjs covers insufficient and sufficient tiers, side-by-side higher yields, two-world pit fill and battle persistence, defeat, Recall and prepared victory. tests/art.cjs covers all 35 forged frame IDs, fine/stone variants and realistic ore/ingot routes. tests/terrain.cjs is deterministic (no random encounter), and guardians.cjs passes. Fresh save round-trip discrepancy fixed. 18 of 24 executable test scripts pass; six older fixture suites (mantle-ui, menus, mimics, nega, potions, traversal) fail on already-existing v0.0.34 assertions/stubs and are not evidence of successful end-to-end play. The installed Chromium launcher lacks its executable; full local browser QA unavailable. Inspected packaged atlas comparisons at 48 and 140 px against original gear/highlands, correcting cell cuts before release. Actual-size in-game home and handset comparison remain open pending Pages and player verification.

## v0.0.36 • 2026-12-22
Quick player-requested tuning following successful v0.0.35 visual playtest: guaranteed scaled resource mimic spoils, reduced worm/wurm rates, distinct World One Sand Worm name, explicit stones and ore drops, persistent full-pack overflow. tests/combat-spoils.cjs tests each ordinary resource, both worlds and all regions, first-chop wood, and full pack pit overflow/collection across save/reload; tests/nega-hazards.cjs updated for exact cutoff, loot and names. Both and art/terrain checks pass. Previous stale tests remain separately tracked; unaided new-game balance is awaiting the planned player wipe/playtest.

## v0.0.37 • 2026-12-22
Player requested immediate tool-balance patch during fresh restart. Stone crafted tools 10×, Fine and all metal tools 2× after Thrift; Fine pick or higher gates copper veins. Retain existing save slot evercraft-v13/schema 12 and all previously owned equipment. No new art, yield, structure or food balance.
Verification: tests/tool-progression.cjs checks all 42 price schedules at five Thrift ranks, unchanged representative non-tools, insufficient resources and crude/fine/metal copper gates plus save round-trip. Five deterministic peaceful fresh journeys reached the fine axe with the new recipes. Updated and reran world, storage, metals and cook fixtures successfully. Of 27 executable suites (excluding peace helper), 20 pass and seven fail on pre-existing expectations (balance, mantle-ui, menus, mimics, nega, potions, traversal). Existing active crude-pick copper mimic battle was loaded from the previous simulation and completed successfully. Node syntax checks passed; Chromium launcher lacks its actual binary, so real browser/offline UI and handset verification remain open. Refresh and check v0.0.37 on title.

## 2026-12-25 • v0.0.40 — Queen of the Hive
Canonical play URL: https://bekw-code.github.io/Evercraft/ ; browser slot evercraft-v14 falls back to v13 and older. Do not distribute pinned play-036/037 URLs for current builds. World model is independent of Phaser and uses successful movement actions for capped honey accrual. See README/DESIGN/SAVE_SCHEMA. Run every tests/*.cjs. New bees.cjs exercises starter failure, prepared and half-health cases, repeated queen victories, migration, both-world boss persistence, capped output, upgrade tiers, all Nega food recipes and collection. Art and menu tests exercise new art routes, navigation and tab contents; queen art compared at 145 px against approved guardians. Existing baseline assertion failures in balance, mantle-ui, mimics, nega, potions and traversal remain. The local Chromium executable is absent despite its wrapper; actual in-game visual/touch/full playthrough is pending. Do not claim the focused fixture runs were manual gameplay.

## v0.0.41 • 2026-12-25
Use the canonical Pages root and check title v0.0.41. Browser key evercraft-v15, previous key v14 preserved. World.toolChains, previousTool and toolRecipes define the linear chains; World.batchPrice includes the single required predecessor while price lists stackable ingredient costs. The tool is consumed atomically in craft; obsolete ranks and starter gear are consolidated on migration. Higher picks satisfy old copper-pick ownership validations. Magic Flask is a normal null-or-fill vessel; only a carried one grants filtering. See upgrade-flask.cjs, tool-progression.cjs, menus.cjs and art.cjs. New art compared beside iron flask at 48/54 px. Automated tests include seven whole upgrade chains, split-chest bills, old duplicate gear migration, equipped shovel, all vessels and Nega filtering. No full manual expedition or physical-phone testing; six previously failing baseline assertions remain unrelated.

## v0.0.42 • 2026-12-27
Canonical play URL: https://bekw-code.github.io/Evercraft/ ; title v0.0.42. Save key evercraft-v16, v15 preserved. Magic Flask owners unlock Heal (key 3/tap) with 30 MP for 50 HP twice, then two cooldown turns. See DESIGN/SAVE_SCHEMA. Run node tests/heal.cjs; field and combat state, stored flask, migration, rejected casts, cooldown, save round-trip, narrow and desktop Battle scene handlers verified. All 26 retrieved prior test files rerun before/after: same six pre-existing balance/mantle-ui/mimics/nega/potions/traversal assertion failures, plus local art asset existence check (source-only checkout; routing passed both). Other 19 files passed, as did the new heal suite. Chromium wrapper lacks executable; physical device and actual browser interaction remain pending. Watch playtest sustain at Nega tier, not just fixtures.

## v0.0.43 • 2026-12-27
Player clarified 250 HP twice, not 50 HP twice: 30 MP for up to 500 HP total, with three cooldown turns after the second pulse. New key v17, healVersion=2. Verify tests/heal.cjs and title v0.0.43. Previously identified unrelated baseline failures and lack of a local Chromium binary remain. Player device test pending.

## v0.0.44 • 2027-01-01 • Wall of Flame
Canonical play URL: https://bekw-code.github.io/Evercraft/ ; title v0.0.44, save slot evercraft-v18 with v17 and all older slots preserved. New Nega worlds end at radius 256; legacy Nega discovery determines a finite larger wall only when necessary. Craft → Gear offers permanent post-Spike Heat-resistant lining at home (150 silver, 100 gold, 50 Parts III; Artisan/Furnace). Shatter Wall still requires the gold/platinum pick. No other balance change. A legacy active unlined expedition can finish and depart; no re-entry until upgraded. See DESIGN/SAVE_SCHEMA and tests/fire-boundary.cjs. Original fireWall.webp and heatLining.webp compared beside surf at 247×90 and fur lining at 48×48; asset dimensions/alpha and actual Field texture selections verified at four edges, narrow/wide viewport sizes, and Gear menu fixture verified. Re-ran all 32 Node scripts: 26 passed (including two helper modules), the same six failures on v0.0.43 (balance, mantle-ui, mimics, nega, potions, traversal; matched baseline assertions). No new test failures. Chromium wrapper lacks the browser executable; actual in-game screenshots at home and boundary, physical handset, offline reload, and full manual expedition/pacing remain unverified. Use title version to confirm Pages deployment.
 
## v0.0.45 • 2027-01-01 • Save recovery hotfix
Canonical Pages URL; title v0.0.45. No gameplay change. User reported v0.0.44 save failure and lost latest gold/cooking on reload. Suspected LocalStorage quota; exact device exception unconfirmed. Primary uses IndexedDB Evercraft-saves/saves/current (transaction-complete acknowledgment), reads legacy v18–v4 only if primary absent; keep old keys, never prune. Inaccessible/corrupt primary stops automatic saves, optional legacy read-only recovery view. Explicit Save waits for commit; inspect warning and export live state before reload if necessary. tests/save-persistence.cjs reproduces a full simulated LocalStorage quota, actual gold mining/smelting and cooking, commit/reload, unchanged copies, order, failed transactions, inaccessible/corrupt data, and absent-IDB fallback. All 33 Node files run: 27 pass (including two helpers), six same baseline failures (balance, mantle-ui, mimics, nega, potions, traversal). Real browser IndexedDB/physical device verification pending; Chromium wrapper has no executable. Already-unsaved progress cannot be reconstructed from storage unless backup exists.

## v0.0.46 • 2027-01-01 • Apiarist's Exchange
Canonical Pages root, title v0.0.46. Build → Iron delivery box, Artisan + Furnace, approved pre-Thrift bill (100 iron, 50 Parts III, 50 Masonry III, 40 lumber). Access Exchange at home by tapping station, X, owned craft card or Menu. Orders deduct exact honey from pack/chests; choose bundle and batch, then confirm. Home sleep dispatches; collect ready stacks; uncollected goods persist. 8 distinct honeys and exact approved table in README; Nega stings 45/75/110/150 in geographic order, unchanged queen difficulty and production. Ash Honey old stock retained, three new IDs and queue state validated/migrated in schema 12; keep v45 IndexedDB transaction backend. Existing purified honey dish chooses largest stocked regional Nega honey, actual ingredient visible; ties favor earliest index. The new original delivery box sprite was compared at 48 and 112 px beside the approved chest sprite; actual scene and physical handset still need a player test.

Tests: exchange.cjs covers actual construction from supplied ingredients, Thrift, eight ratios/restrictions, payment split, overnight queue and partial/full inventory, tampered save rejection, old Ash stock/colony migration, cooking each Nega honey, actual four wild hives and food recovery, and real Exchange handlers mocked at four screen sizes including 270×430 and 480×228. Existing bee fixture verifies all four Nega queen battles and production, and save-persistence extends the v45 simulated transaction backend with order → reload → sleep → reload → collect → reload. Updated art and generic price/legacy fixtures for this extension. Real browser binary still unavailable locally.

Full suite: 28/34 Node scripts pass (including two helper modules); same six baseline assertions as v0.0.45 (balance, mantle-ui, mimics, nega, potions, traversal). No new failing scripts; physical device balance and visual/layout QA remain pending.

### v0.0.47 — Beneath the Ice (2027-01-01)
Implemented and tested ice holes, ordinary/advanced cleats, iron/magic rods, two fish tiers and rare optional Frostmaw encounters. Exact bills, damage, stamina, outcomes and controls in README. Dedicated tests/ice-fishing.cjs covers both worlds, legacy saves, loss/traction, roll boundaries, no RNG when unable to cast, actual combat, full-pack loot persistence and nutrition. Art routing and menu fixtures updated. Six existing unrelated regression failures remain; desktop/mobile browser visual validation pending. No save reset. User should enter Ash Tundra with old cleats and use direction controls to slide toward a hole; tap a hole to fish instead.

### v0.0.48 — Fishing Mastery (2027-01-01)
User playtested v47 and reported overall good play/visuals; requested cast/loot animation, slightly fewer fish and increasing non-fish yields. Implemented 600 ms casting feedback using existing KAN rod/item sprites, line/splash, visible amount, one action/one save and 460 ms boss introduction. Iron rod 49/50/1, magic rod retains 99/1. Fishing skill increments on actual ordinary catches and increases salvage per 12, never fish. Checked rank boundary, high skill, both worlds, reload and v47 migration, Field animation callbacks at three viewport sizes, spam guard, boss transition, resize, reduced-motion and save-before-motion. Browser executable still missing; player will verify actual animation in live browser. No unrelated changes.

### v0.0.49 — The Beekeeper’s Suit (2027-01-01)
Approved permanent late-game Mantle upgrade implemented. Exact recipe, Thrift convention, gate and immunity scope in README. Dedicated tests/beekeeper-suit.cjs exercises shortage/duplicate/batch rejection, split-chest craft, both-world migration, all eight hive sting values, exposure, identical queen/mimic combat and rewards, and real Gear/Mantle/Field scene handlers at three viewport sizes. Original item artwork compared beside approved robe/heat-lining icons at 48 px and 140 px; cache and load routes updated. Full browser/handset rendering remains pending (EC-0044); no unrelated balance changes.

Full regression v0.0.49: 31/37 Node scripts pass (including tool-fixture helper). Reran all six failed suites against the untouched v0.0.48 snapshot: balance, mantle-ui, mimics, nega, potions, traversal fail at the same assertions with the same actual/expected values. No new failures. Browser executable is absent; actual device test pending.
