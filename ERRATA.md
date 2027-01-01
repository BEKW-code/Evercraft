# Evercraft — Permanent Errata Ledger

At project founding no game implementation existed, no gameplay defects have been assessed. This is not a claim that the project is defect-free.

Assign sequential IDs EC-0001, EC-0002, etc. Never delete resolved history or reuse identifiers. Record recurring patterns and link related entries.

## Entry template
- ID / date:
- Affected version / system:
- Intended behavior:
- Observed behavior:
- Consequences:
- Established cause:
- Suspected cause (if any):
- Corrective action:
- Implemented correction and verification:
- Status:
- Related entries / systemic improvements:

Report through repository issues or the in-game menu. Do not include private information in public reports.

## EC-0001 • 2026-12-15 • Resolved in v0.0.2

The prototype mixed HTML controls and a fixed grid. On narrow screens, the field shrank independently of the buttons. Phaser scenes now lay out touch controls and the field together. Chromium touch tests included 270 × 540 and 600 × 270. Physical device testing remains open.

## EC-0002 • 2026-12-15 • Resolved in v0.0.2

Exhaustion without supplies or nearby water could strand the player because only home allowed rest. Field camp restores mobility. Covered in tests/world.cjs.

## EC-0003 • 2026-12-15 • Resolved during v0.0.2 testing

The walker covered resources on the center line and browser fonts rendered some arrows as emoji. Offset the sprites and draw directional triangles directly. Rechecked portrait and landscape captures.

## EC-0004 • 2026-12-16 • Resolved during v0.0.3 testing

Four ingredients squeezed into one line of text made recipe costs hard to read on the smallest screen. Each material now has an icon and color-coded owned/required counts. Rechecked the Build page at 270 × 540 and 480 × 215 in Chromium touch emulation. Related to EC-0001.

## EC-0005 • 2026-12-16 • Resolved in v0.0.4

Playtest of v0.0.3 found buildings were decoration only on the field. They lacked interactive targets and interior scenes. Added tap targets and persistent furnishing layouts. Verified entry, upgrades, furniture moves, loom interaction and save reload in Chromium.

## EC-0006 • 2026-12-16 • Resolved in v0.0.4

Every ten harvests granted an automatic stamina level, making early progression too fast and removing player choice. Replaced direct harvest XP with exploration and crafting XP plus attribute and perk spending. Tested 20 harvests in place and migrated an existing level.

## EC-0007 • 2026-12-16 • Resolved during testing

At 480 × 215 the status strip obscured building labels. Moved the strip below the character on short home views and rechecked the capture. Related to EC-0001 and EC-0004.

## EC-0008 • 2026-12-16 • Addressed in v0.0.5

The v0.0.4 playtest reached advanced tools and beds directly from abundant raw materials. Workstations arrived with the building. Added refinement, station prerequisites, finite stone and day-based recovery. Fresh-world journeys complete the new chain. Player assessment of pacing remains open.

## EC-0009 • 2026-12-16 • Resolved during testing

After using the workshop, reopening Craft from the field retained the room context. Back returned to the workshop and a subsequent Bag tap reached Fuel. Explicitly reset scene data on field entry to Craft and Bag. Replayed the touch sequence and verified the refined pack page.

## EC-0010 • 2026-12-16 • Resolved in v0.0.6

Switching between trees and deposits forced players through Gear because gathering checked the selected hand. Gather now chooses the best owned tool for each node. Tested mixed harvests with an empty hand and a different tool selected, plus five journeys without manual equipment changes.

## EC-0011 • 2026-12-16 • Resolved in v0.0.7
v0.0.6 showed six entries at once and counted occupied stacks without enforcing capacity. Added persistent counts and checks before gathering, taking, crafting and changing outfits. Tested blocked actions for unchanged state and crafting into a newly freed slot.

## EC-0012 • 2026-12-16 • Resolved in v0.0.7
Biome names were display-only. All harvests incremented food and lost their identity. Tested gathering and eating each type separately. Historical totals survive as mixed rations because individual types cannot be recovered.

## EC-0013 • 2026-12-16 • Resolved in v0.0.7
The drink action described a flask but decremented loose water. Added actual vessels with capacity, storage and refill actions. Verified direct drinking without a vessel, empty vessel occupancy, stored fills, migration and offline resume.

## EC-0014 • 2026-12-16 • Resolved in v0.0.8
Repeated slot counts on Back and Exit and a permanent equipment and XP line crowded small displays. Removed the duplicate labels, kept capacity on Bag and added a 2.2-second timeout for action feedback. Verified in Chromium phone emulation.

## 2026-12-16 • EC-0015

EC-0015 • v0.0.8 • Resolved in v0.0.9

Players could not find the copper pick through the rotating Craft banner. The recipe existed behind two category switches. Replaced these with persistent left controls. Verified category rendering and direct touch selection in Chromium. Related to EC-0014.

## 2026-12-16 • EC-0016 • v0.0.9 → v0.0.10

The chest accepted only material and vessel IDs, excluding spare tools. Three-slot validation and individual chest paging made stored supplies hard to locate. Added ten-slot validation, combined browsing, gear locations and confirmed discard for crafted tools. Resolved in local tests including migration, touch transfer, reload, active gear preservation and crafting across two chests. Related to EC-0015.

## 2026-12-16 • EC-0017 • v0.0.10 → v0.0.11
Independent 4.4% water rolls produced scattered single-tile obstacles throughout the world. Replaced with spaced multi-tile ponds. Verified a detour and falling water coverage in four regions across 16 seeds. Resolved for new terrain. Existing surveyed puddles persist by design. Repeat shore drinking for 20 stamina remains open for balancing.

## 2026-12-16 • EC-0018 • v0.0.11 → v0.0.12
Gear implied one selected tool and blocked its storage despite automatic harvesting. Related to EC-0016. Removed hand selection, retained worn slots and confirmed discard. Migration, storage and automatic tool tests passed.

## 2026-12-16 • EC-0019 • v0.0.11 → v0.0.12
Both ore types and both hoes used low-detail recolored patterns inconsistent with existing sprites. Replaced with separate illustrated frames based on mill and gear sheets. Checked small previews and automated frame routing. In-game visual review pending.

## 2026-12-16 • EC-0020 • v0.0.11
Playtest reported the harvesting grip appears to emerge from the torso. Cause unverified. Animation adjustment deferred by request.

## 2026-12-16 • EC-0021 • v0.0.12 → v0.0.13
Playtest found empty inventory entries, scattered categories and excessive repeat taps. Fixed static pack listing, tier menus and single-run crafting. Updated old furnace and anvil page targets found during development. Batch and simulated menu tests passed. Visual touch review pending.

## 2026-12-16 • EC-0022 • v0.0.13 → v0.0.14
The stamina-only eating check blocked healing while injured with full stamina. Check both caps. Verified partial HP recovery, no wasted serving at both caps and cooldown in tests/house.cjs. Resolved in simulation.

## 2026-12-16 • EC-0023 • v0.0.14 development
Initial Craft House validation required a copper pick forever, although a player can spend remaining iron and discard the pick. This could reject a legal save. Removed the extra ownership requirement before release. Verified discard and reload in tests/house.cjs. Resolved.

## 2026-12-16 • EC-0024 • v0.0.15 development
Early combat test fixtures teleported without marking the tile explored, assumed constant Meadow damage and reused a defeated mimic across screen sizes. Corrected the fixtures, retained save validation and verified distance-adjusted hits and all three layouts in tests/mimics.cjs. Resolved in simulation. Actual browser animation review remains open.

## 2026-12-16 • EC-0025 • v0.0.15 → v0.0.16
Playtest found quick eat spent berries ahead of cloudberry jelly. The field used inventory order except when injured at full stamina. Manual eating lacked a visible action. Rank prepared meals by recovery and add Food plus labeled Pack actions. Verified via tests/meals.cjs, house.cjs and menus.cjs. Resolved in automated checks.

## v0.0.19 • 2026-12-17
EC-0026 • During development the initial thorn check reused wheat's metal sickle list. That blocked stone-tier clearing. Split the tool lists and added a trail-crafted stone sickle. Resolved before release. tests/terrain.cjs verifies both regions without metalworking.

## v0.0.20 • 2026-12-17
EC-0027 • KAN drift in v0.0.19. The Craft House, three stations, furnace, both ingots, three vessels, five cooking sprites and apiary used separate canvas drawings or coarse grids that visibly clashed with the original workshop. Replaced with assets/craft.webp, added frame tests and documented reference checks in AGENTS.md. Sprite routing passed. In-game visual acceptance pending.

## v0.0.21 • 2026-12-17
EC-0028 • Recurrence of EC-0027. Four honey jars still used block graphics after the apiary update. Crossed lines and nested ellipses made the thorns and quicksand resemble barricades and holes. Replaced all six with referenced artwork in wild.webp. Verified packed transparency, honey routing and terrain mechanics. In-game visual review pending.

## v0.0.22 • 2026-12-17
EC-0029 • I missed the requested mimic increase during the v0.0.21 flora release. The rate stayed at 1%. Corrected to 1.25% and verified 125 encounters across 10,000 evenly spaced rolls, including separate boundary checks. Check mid-build requests against the release diff before publication.

## v0.0.23 • 2026-12-17
EC-0030 • Pre-release migration failed for v0.0.22 saves. The honey stack ID was derived from the renamed Highlands label, so the parser expected windlandsHoney in old inventories. Fixed before publication by freezing all four honey IDs independently of display names. Verified old and new item lists are identical, retained stored counts and tested seven old positions with and without encounters. Added regression checks in tests/traversal.cjs. Resolved.

## v0.0.24 • 2026-12-17
EC-0031 • The bench bypassed Tier III milling. Added a Craft House Millstone prerequisite. Verified missing-station refusal and batch milling from chest stock. Resolved.

EC-0032 • The previous balance commits left six test scripts expecting old yields, costs, healing or damage and kept the previous cache name. Updated assertions and bumped the worker version. Check balance changes against the full suite. Browser cache replacement still needs device verification.

EC-0033 • 2026-12-17 • v0.0.24 wheat regression test searched the former Windlands ring and expected pre-balance yields. Test failed before finding wheat. Corrected the search region and verified 3 and 5 wheat with a total of 8 stored. Resolved. Review regional fixtures with terrain and economy changes, as in EC-0032.

## v0.0.26 • 2026-12-17
EC-0034 • Spike's 80 base damage was too low in the user's v0.0.25 playtest. Increased it to 1,000. Verified the worn Guardian Amulet reduces damage to exactly zero and that removing it restores damage. Further live balance assessment remains open.
EC-0035 • Adding a second reward to Gale Talon would invalidate a legitimate v0.0.25 active fight with only one free slot. Pending reward collection preserves that victory and both items. Verified migration from actual v0.0.25 and the full-pack recovery regression in tests/guardians.cjs. Resolved.

## v0.0.27 • 2026-12-17
EC-0036 • Recurrence of EC-0027/EC-0028. User reported new boss art looked 8-bit next to approved detailed arcade-era art. Inspection confirmed that v0.0.24–26 used runtime canvas paths and gradients for 15 sprites. Replaced all 15 with assets/guardians.webp, based on the original atlas, craft and rare-resource references; removed the canvas painter. Verified frame selection, transparent bounds and visual comparison at 48 and 140 pixels. Live device comparison remains open. KAN contributor standard now explicitly requires 32-bit arcade-era continuity and disallows shape-based stand-ins for final art.

EC-0037 • User reported defeating Winter Widow in roughly two hits using iron weapons while entering at half HP. Inspection confirmed regional bosses multiplied weapon damage by level+1 without bound. Switched regional strikes to diminishing level scaling and retuned Gale Talon HP so longer fights do not become tedious. Tested all three regional victories with tier-appropriate gear and limited carried food, unprepared half-HP level-4 iron defeat, at least four strikes against Winter Widow even at level 1,000 with iron and feast, and active fight migration. Spike and reward progression unchanged. Simulation verified; live player balance and real save-specific reproduction remain open.

## v0.0.28 • 2026-12-18
EC-0038 • User playtest reported all regional bosses still too easy and ordinary mimics slightly too weak, recurring after EC-0037. Doubled regional guardian base damage and modestly increased mimic scaling. Prepared victories, half-HP defeat, high-level gear bounds and existing guardian migration tested. Live balance remains open.
EC-0039 • User reported excessive tier-three ore and instant completion of all iron tools. Confirmed iron ore used 6/9 base yield across five strikes plus uncapped bonuses; tree harvesting took one chop and one encounter roll. Iron now yields 2/3 over eight strikes; copper over six; trees require 2–5 chops, each with an encounter roll. Kept practice and perks. Verified partial saves, mid-chop mimic battles, depleted deposit migration and actual crafting regressions. Further grind calibration requires live play.
EC-0040 • User reported tier-two food healed only 6 HP, too close to raw food, and bread scaling felt wrong. Confirmed blanket halving of prepared non-baked food, then a large discontinuity at bread. Preserves and stews now grant 15–20 HP and baking 30–50, with raw at 5. Verified exact food values and meals. Live balance remains open.
EC-0041 • User judged 1,000 base iron ingots for the flask excessive. Halved recipe to 500 base (1,000 actually charged before Thrift under the existing 2× pricing rule); copper remains 250 base and 20 sips; iron stays 50. Verified exact bills, capacity and storage. Playtest acceptance pending.

## v0.0.29 • 2026-12-18
EC-0042 • During development, adding post-Spike food/metal recipes to the shared registries exposed two old test assumptions: batch fixtures expected every recipe before Spike, and quick-eat fixtures unrealistically preloaded all future meals. Corrected World One fixtures; tested actual Nega crafting and meal recovery in nega.cjs instead. Resolved in simulation.
EC-0043 • Initial test search assumed the Spike site was at nonnegative x; the seeded Meadow can place it in negative coordinates. Expanded test search to the full Meadow. The gameplay spawn logic was unchanged. Resolved.
EC-0044 • The existing local Chromium wrapper reports a missing browser binary, so final browser rendering, actual device taps and unaided end-to-end pacing remain unverified. Mock scene geometry, action handlers and approved sprite routing passed. User can validate deploy on the real phone. Do not report simulated fixture travel as a manual playthrough.

EC-0045 • 2026-12-19 • v0.0.29 flask prices. Generic scaling doubled recipe ingots to 500 copper and 1000 iron. Fixed the actual prices at 250 and 500 respectively in v0.0.30. Verified with flasks, balance and world tests. Resolved.
EC-0046 • 2026-12-19 • Potion integration initially missed Mantle paths and assumed bulk crafting for single-flask recipes. Added matching HP/MP paths and separate single-brew tests. Corrected the combat fixture to enter via gather for valid guardian saves. Nega, batch and potion checks passed. Resolved.

EC-0047 • 2026-12-19 • v0.0.30 battle potion submenu forced another tap even with two health and zero mana potions. Replaced with fixed one-tap HP and MP controls and strongest carried selection in v0.0.31. Simulated handlers at three sizes and keyboard checks passed, including absent stock, full HP, explicit mana selection and stronger test tiers. Physical touch and appearance unverified.


## v0.0.35 • 2026-12-22
EC-0048 • User reported insufficient World Two progression gates. Existing sickle and shovel gates accepted World One gear regardless of world; bramble drops did not evolve. Added escalating material gates and distinct ore/fiber yield rules, including higher-rank yield increments. Existing cleared paths preserved. Dedicated deterministic gate and save tests passed; natural discovery/pacing awaits live play.
EC-0049 • KAN recurrence of EC-0027/EC-0028/EC-0036. User called out reused knapped stone knife at every metal tier and mismatched World Two art. Inspected prior gear routing and newest palette/ore atlas. Replaced tint-reuse for all five metal tool sets with 35 individual sprites, and fine/stone tools with four unique sprites. Replaced the strongly shifted landscapes and stylized ore sprites with reference-guided originals; same sprite frames in gear and animated harvesting. Fixed atlas-cell contamination discovered at 48 px. Compared new and approved icons at 48 and 140 px; physical game/device comparison pending.
EC-0050 • Missing sandpit battle and insufficient-gear damage in Nega. Implemented both-world Wurm chance after paid fill, with distinct Nega contact damage and saveable encounter state. Exact cutoff, save validation, victory/death/Recall covered by tests/nega-hazards.cjs. Rates and stats await player calibration.
EC-0051 • Fresh saves omitted already-supported waterLimit and newly awarded Mantles omitted the balance marker, so first import modified a freshly saved object. Initialize both on creation; existing legacy migration unchanged. Regression suite revealed multiple older fixtures stale against v0.0.34 balancing and rendering changes; six remain failing on the baseline as well. Local Chromium binary unavailable (recurrence of EC-0044); no claim of unaided gameplay/device verification. Resolve remaining fixtures separately without altering player balance to satisfy obsolete assertions.

## v0.0.36 • 2026-12-22
EC-0052 • Player observed mimic encounters did not invariably drop the mimicked resource (a first tree chop only advanced the chop counter), and requested scaled victory loot, reduced Sand Wurm frequency, a proper drop, and World One Sand Worm naming. Added independent, guaranteed region/world-scaled bonus, concrete pit rewards, preserved overflow until collection, distinct names and lower odds. Verified via combat-spoils and updated Nega hazard fixtures, including save/reload and full inventory. Actual expeditions pending.

## v0.0.37 • 2026-12-22
EC-0053 • Fresh player restart found tool prices too cheap and fine tools skippable. Applied 10× stone and 2× fine/metal crafting prices after Thrift; required Fine pick or better on copper veins. Updated the tool-price, storage and metal/cooking fixtures to exercise new costs. Verified new gate and prices, five fresh simulated fine-axe journeys and legacy copper combat save handling. Manual player pacing remains open. Browser binary absent (EC-0044 recurrence); seven previous fixture failures remain (including balance.cjs's stale pre-v0.0.36 mimic reward expectation).

EC-0054 • 2026-12-25 • v0.0.40 prior update delivery. Player refreshed a pinned v0.0.36 launch page despite v0.0.39 being published. Verified main deployment and canonical title in Brave on Dec 24. README now leads to the canonical Pages root, versioned scripts and complete updated cache manifest; v14 save key protects the v13 slot. Resolved for canonical navigation; old pinned files remain historical snapshots.
EC-0055 • 2026-12-25 • New cooking/queen release. Old Alchemy duplicated Nega foods and the actual recipes required Alchemy even though shown in Cook. Now Cook owns the actual pot/campfire recipes, Alchemy contains potions only; new oven recipes are gated to Nega. Existing legacy one-queen/day apiaries migrate to movement production, preserving queens and ready jars. Focused tests passed; menu fixture corrected to expect the actual Alchemy station opening. Six unchanged regression fixtures fail on baseline v0.0.39 as well (EC-0051/0053); no unrelated balance changes made. Local Chromium launcher still lacks its executable (EC-0044), so device visual/interaction testing remains open.

EC-0056 • 2026-12-25 • v0.0.41 UX report: previous tool tiers accumulated in Gear and redundant recipes crowded crafting. Implemented linear consumption, next-only menu and legacy consolidation; old copper-pick-dependent validation updated to recognize superior picks. Tested all tool families, mixed pack/chest migration, equipped shovel, blocked upgrades and storage. Added Magic Flask with exact metal bill and chosen 50 Parts III, original art and carried-vessel filtering. Older fixtures that skipped predecessors or expected a spare tool after upgrading were updated to follow new mechanics. Existing six unrelated baseline failures remain; device playtest pending.

EC-0057 • 2026-12-27 • v0.0.42 • Player-reported post-Magic-Flask potion grind and low incentive to raise mana. Recipe progression previously gave water filtering but no healing spell. Implemented Heal at exact requested 30 MP, 50 HP twice, two cooldown turns after second pulse; unchanged existing potion and mana recovery. Verified dedicated engine and Battle scene-handler tests at three viewport sizes, legacy save unlock and reload; same six baseline fixture failures remain (EC-0056), local browser binary still absent (EC-0044). Status: implemented, player pacing/physical-device validation pending.

EC-0058 • 2026-12-27 • v0.0.42 Heal values/label clarification: player specified 250 HP twice and three cooldown turns; prior published increment used 50 HP twice and two cooldown turns based on earlier spoken values. Button “Heal 30” ambiguously represented spell cost. v0.0.43 sets exact revised values and explicitly labels 30 MP; updated phase migration and focused tests verified 250 HP per pulse, 500 total when missing enough HP, 3-turn cooldown, and enemy retaliation. Local browser binary remains absent; player test pending.

EC-0059 • 2027-01-01 • v0.0.43 Nega Windlands lacked the finite environmental boundary established for World One, allowing endless travel. It also had no dedicated heat-equipment analogue to the Tundra lining. User requested both fixes. v0.0.44 adds the impassable Wall of Flame and a one-time silver/gold/Parts III Mantle heat lining before entry. Legacy discovery and active encounters are preserved, without granting a free upgrade. Focused tests verify four directions/corners, gate, split-chest recipe, Waygate, save migration and Field/Gear rendering routes. Existing sprite styles compared at 48 px and mobile wall scale; actual browser/handset QA remains pending (EC-0044). No unrelated balance changes.

EC-0060 • 2027-01-01 • v0.0.44 • Player reported persistent “Save failed • Export via menu”; after reloading, the last gold farming expedition and prepared food were lost. Intended: autosave every successful action and retain progress on reload. Established cause of lost progress: save writes were failing; v0.0.44 catches storage errors without reporting type. Suspected trigger (not confirmed on player's device): accumulated per-release full LocalStorage snapshots exceed the browser's origin quota. Simulated quota exhaustion reproduced the old failure. Corrective action: single transactional IndexedDB record, retain all legacy keys, commit acknowledgement, visible failure reason, best-effort unload protection, and preserve/export in-memory unsaved state. Verified a quota-limited browser-storage fixture using actual gold mining/smelting/cooking and World.parse, reload, ordering, abort, corrupt/access-denied handling and unchanged old snapshots. No claim that already-lost progress is recoverable or that the user's exact exception is identified. Status: hotfix implemented; real user browser migration/playtest pending. Browser binary unavailable (EC-0044 recurrence).

EC-0061 • 2027-01-01 • v0.0.46 • During the exchange extension, the old bees test assumed all Nega honey pooled into Ash, and the legacy inventory fixture simulated schema 4 while retaining a newly-created tradeVersion marker and removing the new honey fields. Both failed against the intended new semantics/strict migration; corrected the expectations and made the legacy fixture omit the new fields. Confirmed old pooled Ash and original eight colony records remain intact, new regional stock migrates to zero, and all order/overnight/collection state persists through the v45 transaction mock. The original six pre-existing regression failures remain unchanged; 28/34 scripts passed. Chromium wrapper still has no executable (EC-0044 recurrence). Status: implementation/test fixtures resolved; live browser and player economic calibration pending.

EC-0062 • 2027-01-01 • v0.0.47 • QA found that rejecting a randomly selected catch after a full-pack roll would permit rerolling for free. Corrected by checking available space for possible single-stack catches before any RNG or stamina use; dedicated test verifies no RNG and pending boss bounty recovery through save/reload. The new recipe/gear list also required six existing fixture adjustments to reflect intentional additions; all six now pass. Existing six unrelated baseline failures remain; browser/handset check pending.

EC-0063 • 2027-01-01 • v0.0.47 player feedback: repeat fishing was visually static; iron-rod fish yields felt too generous and non-fish loot remained fixed. v0.0.48 responds with rod/splash/catch feedback, one-action lock, 49/50/1 odds and use-based salvage scaling. Verified real engine and scene handlers, rank and migration tests, and no duplicate actions while presenting a result. Actual browser visual validation remains pending (EC-0044 recurrence).

EC-0064 • 2027-01-01 • v0.0.49 pre-release QA: the existing two-row multi-ingredient layout would put the Beekeeper’s Suit's third ingredient row outside its recipe card. Expanded Gear card height and calculated ingredient rows from the actual count. Dedicated real scene-handler tests confirm all six amounts inside their card at 270×430, 480×228 and 1280×800; no new regression failures, same six baseline failures reproduced. Actual device validation remains pending (EC-0044).
