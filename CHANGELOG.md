# Changelog

## Founding notes — 2026-12-15
- Established project vision, design scope, continuity protocol, contributor instructions, save requirements and Errata ledger.
- No playable game or save schema implemented yet.

Target first release: v0.0.1 — Sticks & Stones.

### Founding design additions — 2026-12-15
- Established the Fifty Oil Drum Doctrine: slot-based inventory without encumbrance.
- Added Oblivion to the genetic library; established use-based uncapped skill mastery and improved returns.
- Established fuel/battery operating costs and industrial backpressure requirements for future systems.
- Documentation only; no gameplay implementation.

- Documented amnesia opening, randomized equipment, environmental gear gates, deep item upgrades and deferred Item World inspiration.
- Recorded Phaser direction and user-selected GitHub Pages workflow; no implementation yet.

- Expanded randomized starting loadouts and established food/water, health, stamina and mana recovery requirements. Design only.

- Recorded Two Legacies death-choice design; no implementation yet.

- Confirmed persistent player-built compound and preparation-driven expedition risk.

- Recorded New Game Plus and Mercenaries-inspired replay modes as confirmed future features.

## v0.0.2 • 2026-12-15 • Sticks & Stones

- Replaced the hybrid prototype with Phaser Title, Field, Bag, Craft and Menu scenes. Added original illustrated sprites, four landscapes, walking animation, touch travel and responsive controls.
- Added versioned autosave, prototype migration, export/import, local engine and offline cache.
- Added practice yields, levels, outfit bonuses, lining, field camp and simulated days. Added simulation regression tests and updated handoff.

## v0.0.3 • 2026-12-16 • Hearth & Horizon

- Expanded biome distances fourfold. Added fog of war, a pannable map and Recall.
- Added home construction, multiple storage chests, station recipes, active equipment and original building and gear art.
- Replaced turn-based fullness with a stamina gate and four-second cooldown. Added schema 2 migration and offline cache upgrade.

## v0.0.4 • 2026-12-16 • Room to Grow

- Added enterable homes and workshops, movable stations, four decorations, three bed tiers and a cottage expansion.
- Separated gathering skills from character advancement. Added stat choices, ranked perks and schema 3 migration.
- Added room and furniture art, browser screenshots and regression tests.

## v0.0.5 • Earn Your Keep • 2026-12-16

- Started a separate level-zero world. Reduced resource density, checked starter access and introduced finite outcrops, bare bushes, stumps and day-based regrowth.
- Added nine intermediate materials, tiered benches, spindle and loom construction. Updated gear, furnishings and building costs.
- Added paged inventory and storage, workshop upgrade guidance and mobile recipe cards. Added automated fresh-world journeys.

## v0.0.6 • 2026-12-16
- Gather automatically uses the best available tool. Manual hand selection stays intact.
- Doubled all recipe inputs after Thrift. Kept yields, stamina costs and saves unchanged.
- Replaced the shack stamina readout with the day.

## v0.0.7 • 2026-12-16
- Enforced pack slots, added persistent counts and separated four edible harvests.
- Added refillable flask, craftable canteen, direct pond drinking and schema 4 migration to a new save slot.

## v0.0.8 • 2026-12-16
- Added finite copper and iron, ore practice, a furnace, charcoal smelting and six tools. Migrated saves to schema 6.
- Removed slot counts from Back and Exit and the persistent field equipment line. Action results expire automatically.

## 2026-12-16 • v0.0.9

v0.0.9 adds direct craft navigation, six tools per metal, grade II and III components, campfire and pot cooking, three edible recipes and schema 7. Limited the homestead test fixture to its original materials to keep it within pack capacity.

## 2026-12-16 • v0.0.10

Expanded every chest to ten slots. Added combined storage, numbered locations, automatic deposit routing, gear transfers and confirmed removal of spare crafted tools. Preserved home-wide ingredient pooling.

## 2026-12-16 • v0.0.11
Added pick, axe and knife animations with impact particles and reduced-motion support. Added broad ponds and progressively drier travel, preserving previously explored terrain.

## 2026-12-16 • v0.0.12
Removed single-tool selection. Added Highland wheat, copper and iron sickles, and original artwork for oxidized ore deposits and both hoes. Migrated saves to schema 9.

## v0.0.13 • 2026-12-16
Combined tool tiers, milling with parts and fuel with forge. Moved lining to Gear. Pack shows carried stacks with counts. Added batch crafting and page arrows. Preserved schema 9.

## v0.0.14 • 2026-12-16
Merged Shop into Build. Added Craft House expansion, separately built oven, alchemy bench and enchantment table. Added milling wheat, baking bread and berry bread, and healing at full stamina. Copper pot meals gain two HP per serving. Potion and enchantment recipes remain undecided.

## v0.0.15 • 2026-12-16
One percent mimic roll on valid harvests. Resource-specific reveal, idle and attack motions. Strike, eat or recall. Wins finish gathering. Defeat returns you home at one HP with inventory intact. Added battle autosave and reduced motion support.

## v0.0.16 • 2026-12-16
Prepared meals first on quick eat. Added Food tab, Eat labels, raw and prepared recovery values, and in-bag feedback.

## v0.0.17 • 2026-12-16
Added copper and iron flasks to Gear, with 20 and 50 sips, distinct pixel icons, pond refilling and chest storage. Save schema 11.

## v0.0.18 • 2026-12-16
Visible hives, four bee species, one-time sting on felling, four edible honeys, rare queens and daily apiary collection. Added schema 12.

## v0.0.19 • 2026-12-17
Added a field-crafted stone sickle, permanent thorn cutting and pit filling, shovel selection in Gear, map colors and offline cache refresh.

## v0.0.20 • 2026-12-17
Replace 16 mismatched sprites with a shared workshop atlas, cache it offline and increase Tier 1 construction bills tenfold. Preserve save schema 12.

## v0.0.21 • 2026-12-17
Added discoverable Glow Cap and Frost Bloom plants, updated four honey jars and replaced geometric barriers with bramble and quicksand sprites. Preserve sickle and shovel requirements.

## v0.0.22 • 2026-12-17
Raised mimic frequency from 1% to 1.25%. Combat strength and rewards are unchanged.

## v0.0.23 • 2026-12-17
Added continuous meadow and forest borders, tiered thorn damage and loot, metal shovel fills, snowberries, costlier lining, sliding ice, cleats, the iron-pick Ice Wall and Windlands. Guaranteed a stone with every successful ore strike. Updated map colors, terrain migration and offline cache.

## v0.0.24 • 2026-12-17
Added the Millstone, flour, preserve baking, snowberry pie, Unicorn’s Grace and Gale Feather. Includes the crop, recovery, cooking cost and mimic damage changes from the previous balance commits in the offline cache update.

## v0.0.25 • 2026-12-17
Added Spike and Gale Talon as harvest encounters. Persistent undefeated markers, a victory flag and seeded Meadow relocation after regrowth. Updated offline cache.

## v0.0.26 • 2026-12-17
All four rare harvests trigger guardian battles. Added Mycelial Monarch, Winter Widow and a dedicated Gale Talon sprite. The three regional guardians award their rare resource plus a unique component. Craft the Guardian Amulet at the enchantment table, equip it independently of clothing and lining, and take exactly zero damage from Spike. Raised Spike's base damage to 1,000 and reduced Gale Talon's HP to 600. Updated map, gear, save migration and offline cache.

## v0.0.27 • 2026-12-17
Replaced all 15 canvas-painted sprites with KAN-matched raster assets, preserved original atlas and build art, removed the obsolete painting module, and updated offline cache. Regional guardian attack power uses diminishing level returns; Gale Talon HP rebalanced to 360. Existing active Gale fights preserve the fraction of HP remaining; Spike immunity remains exact.

## v0.0.28 • 2026-12-18 • Earned Progression
- Doubled regional guardian damage; bumped ordinary mimic post-defense scaling from 1.2× to 1.35×. Spike / Amulet untouched.
- Added 2/3/4/5-chop trees in geographic progression order, per-chop mimic rolls, persisted partial progress and remaining-strike hints. Completing the tree awards wood and one practice increment; only the finishing normal chop awards hive loot.
- Copper and iron ore require 6/8 strikes. Iron ore gives 2 or 3 base units with copper or iron pick plus existing uncapped practice and perks. Old exhausted deposits remain exhausted.
- Progressive recovery: raw 5 HP, jam 15, jelly/stew 20, bread 30, berry bread 40, snowberry pie 50. Existing stamina, feast and cooldown unchanged.
- Halved iron flask base ingot bill to 500 (1,000 actual before Thrift); 50 sips, fittings and copper flask unchanged.
- Introduced harvestVersion 1 extension under schema 12, new balance regression suite, and v0.0.28 cache.

## v0.0.29 • 2026-12-18 • Nega World
- Spike unlocks a persistent home portal and Mantle of Unicorn. Old victorious saves are migrated; Mantle consolidates clothing, inherited insulation and earned amulet protection. No new armor pieces.
- 65 resource-specific quadratic-cost paths, all with independently saved ranks and real stat effects; mobile paginated screen with exact benefits and costs.
- Nega World uses independent seed channel and map records, same compass/harvest verbs, free origin exit, 80 MP Recall or defeat return to World One.
- New silver/gold/platinum mining, refining and 21 matching tools; copper and iron in Nether Meadow. Higher picks gate later ore and gold-tier wall breach.
- Toxic raw plants and Ash honey, safe filtered water (one charcoal per fill), five stronger alchemy foods, harsher terrain exposure and mimic damage/frequency.
- Four Nega guardian reskins with unique enchantment rewards and persistent Nega victory. Reuse approved sprites with color tints; no World Three or continuous weather systems.
- Preserve old saves in v12 slot, use evercraft-v13 with schema 12/worldVersion 1, and v0.0.29 service worker cache.


## v0.0.30 • 2026-12-19 • Iron Age alchemy

At the Alchemy bench or Craft → Alchemy, each single brew drains 20 sips from a carried full copper flask and keeps the vessel. Health uses 250 berries and 250 mushrooms for 75 HP. Mana uses 250 snowberries and 250 wild roots for 50 MP. Fixed ingot costs are 250 copper and 500 iron, with existing parts costs and capacities unchanged. Tap a potion in Pack or use P in battle, then 1 for health or 2 for mana. Back or Escape cancels for free. Drinking takes a turn including the normal counterattack. No consumption at full stat. Mantle paths start at one potion for five matching max points.


## v0.0.31 • 2026-12-19 • Direct battle potions

Tap HP or MP on the combat bar or press 1 or 2 respectively. Counts total all carried doses of each type. Empty or full-stat controls are disabled. Combat uses the highest base restoration for the chosen stat from the pack, even for small deficits. No chest access or automatic substitution between stats. Successful use still takes one turn. Map use remains item-specific in Pack. No new tiers, recipes, balance or save changes.


## v0.0.35 • 2026-12-22 • Nega progression and KAN restoration
- Nether Meadow brambles need iron sickles, Rotwood silver, Ash Tundra gold. Higher tiers pass every lower gate; existing cleared paths stay cleared. Rotwood and Ash Tundra brambles yield copper and iron ore respectively alongside fiber; higher sickle tiers improve the yield.
- Nega pits require an equipped silver-or-better shovel and three stones. Missing either inflicts ward-mitigated damage without consuming stones or clearing the pit. World One keeps copper-or-better shovel and three stones with no contact damage. Successful fills in either world roll an independent 8% Sand Wurm encounter; Nega Wurm is stronger. No repeated roll after a successful fill.
- Nega wheat needs gold-or-better sickle; prior metal pick gates and gold Shatter Wall remain. All existing ordinary resource/skill growth and ore yields retained.
- Replace 35 recolored tool icons with individually generated forged art; four additional unique fine/stone-tool sprites. New metal ore/ingot art, two Sand Wurms and four independently illustrated Nega biome panoramas based on the approved original atlases. Common sprite selection for crafting, gear and swings.
- Preserve saves, add optional validated active-pit encounter marker; initialize the already-supported water limit and Mantle balance marker on newly created state. Update cache and versioned entry pages.

## v0.0.36 • 2026-12-22 • Combat spoils
- Every ordinary resource mimic awards guaranteed bonus loot matching its resource (including the first chop of a tree) on victory, in addition to the normal interrupted harvest. Bonus quantities escalate with region and world.
- Sand Worm (World One) encounters now roll 3% per completed pit; the stronger Nega Sand Wurm rolls 5% (both previously 8%). Worm loot: 6 stones and 3 copper ore; Wurm loot: 12 stones and 5 silver ore. Existing encounter HP, damage and XP unchanged.
- Full pack spoils wait safely in shared inventory state and can be collected after making room. Existing saves and active fights migrate unchanged.

## v0.0.37 • 2026-12-22 • Earned tools
- Stone axe, pick, sickle and knife now cost 10× their v0.0.36 ingredient prices at every Thrift rank. Fine tools and all copper, iron, silver, gold and platinum tools cost 2×.
- Copper veins now require a carried Fine pick or a higher pick; a stone pick still mines ordinary outcrops. Preserve the interrupted harvest for already-started legacy copper mimic fights.
- Existing gear, yields, wearables, structures, processing and save schema remain unchanged.

## v0.0.40 • 2026-12-25 — Queen of the Hive
- Removed duplicate cooking entries from Alchemy and moved Nega food preparation to the campfire + copper pot. Added five corresponding oven recipes, 80–100 HP, with existing batch, food cooldown, storage and Mantle mechanics.
- Added eight repeatable queen boss encounters on final hive chops (3% after mimic precedence), persistent undefeated markers, queen rewards and same-biome colony growth. New illustrated queen sprite; regional variants use tints; baked goods and upgrades reuse corresponding approved detailed atlas art.
- Wooden, Silver and Gold apiary tiers; each housed queen produces one jar per 40 successful movement actions and stores ten. Stops at capacity, no idle/offline production or backlog. Nega colonies share Ash honey.
- Additive apiaryVersion 1 migration; separate browser save key v14 with fallback, old queen/day counts converted without losing queens or available jars. Updated offline cache and canonical launch version.
- Focused simulation, art routing and menu geometry passed. Six unrelated prior fixture failures remain; local Chromium wrapper still lacks its executable.

## v0.0.41 • 2026-12-25 • Tools, not clutter
- Tool crafting is now a linear replacement upgrade in each family; the consumed prior tool may be in a home chest. Craft shows the next step only and keeps cleats independent. Old tool duplicates, obsolete starter gear and stored clutter migrate to highest earned tiers; lower carried tools are replaced by the best tool.
- Magic Flask: fixed 250 silver, 150 gold, 100 platinum, 50 Parts III, Artisan/Furnace and post-Spike. Holds 100 sips and filters all carried water vessels on refill; safe pond drinking in Nega while carried. Copper and iron flasks remain. Unique illustrated sprite and offline cache.
- New save key v15 with v14-and-earlier fallback. Focused upgrade, magic water, migration, menu and asset coverage added. Existing ingredient prices and other progression unchanged.

## v0.0.42 • 2026-12-27 • Heal
- Magic Flask unlocks 30 MP healing spell, 50 HP on cast and 50 HP on the subsequent turn, then two-turn cooldown. Field/battle button and key 3; show remaining cooldown and MP. Existing owners qualify.
- Enemy retaliation, potion behavior, water costs, mana regeneration and recall/waygate costs unchanged. No additional water cost for Heal.
- Validated additive save state; browser slot v16 preserves v15 and earlier. Versioned scripts and cache.
- Focused heal and regression tests passed on engine/scene-handler fixtures; six pre-existing failing assertions reproduced on baseline. Art routing passed, asset existence check unavailable in source-only checkout. Actual browser/physical-device visual testing pending (Chromium wrapper has no binary).

## v0.0.43 • 2026-12-27
- Corrected Heal to 30 MP for two 250 HP pulses and three cooldown turns; clarified MP label. Versioned migration preserves prior active phases, v17 save key and offline cache. No other balance adjustments.
- Verified exact 500 HP total where sufficient HP is missing, battle retaliation, cooldown, rejected casts, active-save migration and touch/keyboard scene handlers.

## v0.0.44 • 2027-01-01 • Wall of Flame
- End the Howling Barrens at a four-sided, impassable flame wall, default radius 256, with an orange map marker and an original seamless-style flame sprite derived from the KAN surf composition.
- Add a fixed-price permanent Mantle heat-resistant lining upgrade in Gear: 150 silver, 100 gold, 50 Parts III; post-Spike, Artisan and Furnace. Require it for entering the Barrens, including via Waygate. Shatter Wall pick gate remains.
- Preserve old Nega terrain and active encounters by extending the finite boundary only beyond previously discovered tiles and grandfathering an active unlined expedition until departure. Versioned browser slot v18, preserving v17 and earlier; update script/cache versions, including both art assets.
- Focused fire-boundary, menu, art, save, bee and combat-spoils fixtures and existing suite rerun. No food, combat, tool, ore, or other recipe tuning.

## v0.0.45 • 2027-01-01 • Save recovery hotfix
- Respond to lost gold and cooking progress after the v0.0.44 save warning. Use a single committed IndexedDB record instead of allocating another LocalStorage slot per release; keep all old versions and JSON export/import.
- Await storage initialization before Continue; prefer committed database records, migrate the newest legacy save when the database is empty, preserve last committed data on failure, and never auto-overwrite a corrupt/unreadable database with stale legacy data.
- Menu Save waits for a transaction commit; failed writes retain the in-memory state for export and show a diagnostic; best-effort unload warning protects pending/failed saves. No world/gameplay changes.
- Focused storage lifecycle test reproduces quota failure and mines/smelts gold, cooks food, commits, reloads, and verifies preservation of prior slots, aborted writes and invalid/corrupt saves.

## v0.0.46 — 2027-01-01 — The Apiarist's Exchange
- User-approved eight regional honey currencies and fixed raw-material bundle rates (see README); greater values for common inputs as difficulty rises. No crafted goods, currency conversion or rare guardian rewards.
- Iron delivery box at Artisan + Furnace, exact 100 iron, 50 Parts III, 50 Masonry III and 40 lumber before Thrift. Confirm orders at home using pack/chest stock, sleep at home, collect next morning; preserve both queues across reload, including overflow. KAN original parcel-chest icon shared at home and in Craft. X / home menu / box / owned Build card opens Exchange.
- Independent Nega honey stacks and matching colony/drop routing; keep old Ash stock, queens and per-colony ready jars. Existing purified honey recipe accepts the largest stocked Nega honey type with explicit ingredient preview; no extra food recipe families. Stronger hive stings 45/75/110/150 by geographic ring; unchanged queen difficulty/rarity, movement production and apiary capacity.
- Schema 12 with tradeVersion 1; unchanged IndexedDB and LocalStorage fallback. Added exchange and updated bee, art, inventory, world and durable-save fixtures.

## v0.0.47 • 2027-01-01 • Beneath the Ice
- Added one seeded ice hole per existing sheet in both tundras, exact 50/90 HP falls, last-safe-tile movement and original vs silver-gold cleat traction.
- Added iron and magical fishing rods; instant stamina-cost casts, non-ore salvage, Frostmaw/Nega Frostmaw rare fights and 15-fish rewards; tier-equivalent fish meals and original illustrated sprite atlas.
- Additive save migration, retained IndexedDB, new encounter persistence and reserved victory loot. Updated touch/keyboard actions, map, recipe/gear menus and offline cache.

## v0.0.48 • 2027-01-01 • Fishing Mastery
- Added a short rod cast and line/splash animation, exact loot sprite and quantity pop, input lock, reduced-motion feedback, and pre-animation save.
- Iron rod rebalanced to 49% fish, 50% salvage, 1% boss. Shared fishing practice raises salvage by one per 12 completed ordinary catches; fish remain one, magic rod and other systems unchanged.
- Fishing practice visible beside fishing holes and in rod gear detail. Additive fishVersion 2 migration preserves v47 saves.

## v0.0.49 • 2027-01-01 • The Beekeeper’s Suit
- Added a permanent post-Spike Mantle upgrade in Craft → Gear: the Beekeeper’s Suit. Original honey-gold brocade and metal icon, six-ingredient card, installation status, and offline cache.
- One-time bill: 2,500 thread, 500 brocade, 250 silver, 150 gold, 100 platinum, 50 Parts III before Thrift. Ordinary stings become zero in both worlds; queen combat, mimics, yield, production and general Nega exposure unchanged.
- Additive old-save migration and strict ownership validation; tested crafting, storage, eight hives and UI routing.
