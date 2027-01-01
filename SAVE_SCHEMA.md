# Evercraft saves • schema 1 history

One JSON object under localStorage key `evercraft-v1`. Same structure in exported JSON. Autosave follows gameplay actions. Menu Load reads the current autosave. Import validates before confirmation. Export is the portable backup.

- version is 1. x and y are signed safe integers, starting at 0,0. Water and unprotected tundra are invalid positions.
- All other numbers are nonnegative safe integers. seed selects terrain. day starts at 1, turn and xp start at 0. Level and caps derive from XP and clothes.
- hp, st and mp are bounded by 100, stamina cap and mana cap. fullUntil is the next allowed eating turn.
- outfit is Wizard robe, BDUs or Overalls. tool is Hatchet, Hammer or Shovel. axe, pick, knife and lining are equipped booleans.
- food, water, sticks, stones, fiber and wood count stack units. skill holds harvest counts for the same keys except water.
- used maps signed coordinate pairs like "2,-3" to absolute respawn turns.

If the current key is absent, read evercraft-prototype without deleting it. Unversioned saves use the same terrain hash. Missing day defaults to 1, skills, fiber, wood and fullUntil to zero, equipment flags to false. Legacy true depletion markers expire after 40 additional turns. Unsupported versions and malformed imports are rejected. Failed browser storage requires an exported backup.

## Historical schema 2 • 2026-12-16

Autosave under evercraft-v2. If absent, read evercraft-v1 then evercraft-prototype. Older keys stay intact. Under version 2 the original tool and outfit fields remain starter tool and selected clothing. The legacy fullUntil field is retained but ignored. Additional fields are as follows.

- worn, insulated and the ownership flags shack, bench, workshop, steel, drill and shears are booleans. Workshop requires shack and bench. Insulation requires a lining. Tundra requires active insulation.
- wardrobe lists unique owned outfit strings. hand is empty, the starter tool name or an owned tool ID. axe, pick, knife and lining now mean ownership.
- chests is an array of objects with the six nonnegative stack counts. At most three positive stacks per chest.
- seen maps revealed coordinate pairs to true. nextMeal is a nonnegative Unix millisecond deadline.
- Migration equips the previous outfit and lining, then the first owned axe, pick or knife, falling back to the starter. New buildings and chests start empty. Digestion resets. Coordinates and terrain hash persist, biome thresholds change. Discovery starts around home and the current position because older saves had no route history.

## Historical schema 3 • 2026-12-16

Read evercraft-v3, then evercraft-v2, evercraft-v1 and evercraft-prototype in priority order. Older keys remain intact. Convert schema 2 lifetime XP into the equivalent level and fractional progress on the new curve, rounding down to whole XP. Unspent points derive from level minus allocations. The automatic 2 stamina per level is retired and current stamina is clamped to its recalculated cap. Existing workshops receive movable stations.

- stats holds hp, st and mp allocations. perks holds focus, thrift and harvest. Each is a nonnegative safe integer. Allocations cannot exceed earned points.
- survey counts 0–24 newly discovered cells towards the next XP. rested holds the last sleep bonus, bounded by bed tier.
- cottage is boolean. rooms.shack contains six or nine item IDs and rooms.workshop contains six. Empty spaces use empty strings. At most one bed is allowed. Finished workshops have exactly one bench, loom and anvil. stored counts flowers, rug, lamp and books.
- Layouts, purchases and storage persist. Resume opens the field at the saved coordinates.

## Schema 4 • 2026-12-16

v0.0.5 deliberately starts a separate world in evercraft-v4. Changed terrain and finite resources make prior depletion records incompatible. No fallback or automatic conversion. Earlier browser keys remain untouched. Import requires version 4 and validation before replacement.

- used maps coordinates to the absolute return day or -1 for permanent depletion. mined counts strikes per outcrop from 1 to 5. The fifth requires a permanent depletion marker.
- Inventory and chests accept lumber, cut, parts, masonry, kindling, charcoal, thread, cloth and brocade alongside raw stacks.
- spindle, carpenter, loom and artisan form a boolean prerequisite sequence after workshop. The room keeps the same bench slot and adds spindle, loom and anvil as earned. The new workshop starts with one bench.

## Schema 5 • 2026-12-16
Read evercraft-v5, falling back to evercraft-v4 only when absent. Save to evercraft-v5. Imports pass through the same parser. Schema 4 food moves to rations per location. Pool old water into the carried flask, including stored water. Schema 4 supplied at most three sips with no refill. Reject over-capacity totals. Preserve skill.food.
Pack and chests use berries, mushrooms, roots, cloudberries and rations as nonnegative integer stacks. flask and canteen are null when absent, otherwise integer fills from 0 to 3 and 0 to 6 respectively. Exactly one flask and at most one canteen per world. No loose food or water keys. Validate 16 or 18 pack slots and three per chest.

## Active schema 6 • 2026-12-16
Read evercraft-v6 first, then evercraft-v5 and evercraft-v4 only for missing keys. Save to v6. Apply 4 → 5 first when needed. Initialize copperOre, ironOre, copper and iron stacks in pack and chests to zero, plus copperOre and ironOre skill counters. Initialize furnace and the six metal tool flags to false. A built furnace must occupy exactly one workshop cell. Preserve seed, used, mined, seen and existing gear. The fifth hit records mined[position] = 5 and used[position] = -1 permanently.

## 2026-12-16 • v0.0.9

Schema 7 uses evercraft-v7 with fallback to v6, v5 and v4. Migration initializes parts2, masonry2, parts3, masonry3, jam, jelly and stew to zero in pack and chests. New flags default false for campfire, pot and both metals’ Hammer, Shovel and Hoe. Existing tools and depleted veins carry forward. The pot requires a furnace. Cooking checks both flags.

## 2026-12-16 • Schema 8

Read evercraft-v8 before v7, v6, v5 and v4. Write only v8. After earlier migrations, add an empty gear array to each v7 chest. Each entry references an owned gear ID, globally unique among chests and unequipped. Count stacks, vessels and gear toward the ten-slot chest limit. Pack slot rules are unchanged.

## v0.0.11 • Schema 8 additive terrain field
oldTiles is an object of previously surveyed coordinates mapped to true. Fresh games use an empty object. When absent, copy seen once on load to preserve historical water and land. Validate keys against seen. Further exploration does not expand oldTiles. Loading a new save in an older build may fail because shorelines differ.

## v0.0.12 • Schema 9
Read evercraft-v9 first with v8 through v4 fallback. Write v9 separately. Validate and retire the legacy hand selection. Initialize wheat in each bag and skill.wheat to zero and copperSickle and ironSickle to false. Validate as normal stacks, skill and metal tools. Preserve explored terrain masks, equipment ownership and gear locations.

## v0.0.14 • Schema 10
Write evercraft-v10, read v10 first then v9 through v4. Migration adds grain, bread and berryBread at zero to pack and chests. Initialize craftHouse, oven, alchemy and enchant to false. Keep workshop and existing station positions. Upgrading appends three spaces. Require furnace and artisan for the expanded room, and one matching room entry per built station. A consumed iron bill does not impose permanent copper pick ownership.

## v0.0.15 • Schema 10
Optional fight stores positive integer enemy HP. Absence means exploration. Derive species and stats from the current tile, position and carried equipment. Validate HP and probe harvest eligibility on copied state without rolling or awarding anything. Resume in Battle. Delete fight on defeat, recall or victory.

## v0.0.17 • Schema 11
Read evercraft-v11 first, then v10 through v4. Write only v11. Migration from 10 adds copperFlask and ironFlask as null in the pack and every chest. Null means absent. Integers from zero through 20 or 50 represent remaining sips. Enforce uniqueness across all locations, furnace for both and artisan for iron.

## v0.0.18 • Schema 12
Read evercraft-v12 first with v11 through v4 fallback. Preserve old slots. Migration adds four zero honey stacks to all bags, apiary false and four null colonies ordered Meadow through Tundra. Null means undiscovered, zero means queen found, positive values record the last collection day. Require Carpenter for a built apiary. Hives are derived from seed and live tree state.

## v0.0.19 • 2026-12-17
The v12 slot gains terrainVersion 1. Legacy saves without this field initialize sickle to false, shovelHeld to an empty string and cleared to an empty coordinate map. A run under the old player is cleared at migration. Only carried shovels may be selected. Cleared entries must be true at valid run positions. Previously harvested tiles stay accessible.

## Flora extension • v0.0.21
Schema 12 adds floraVersion 1. Missing extension on old saves initializes absent glowCap and frostBloom counters to zero in the pack and every chest. Both use nonnegative integer stack validation. Plant positions derive from the seed. The existing used table records the next harvest day.

## v0.0.23 • 2026-12-17
Keep evercraft-v12. terrainVersion 2 adds boolean cleats and extends cleared to border tiles and winter thorns. Cleats use carried gear and chest storage. Keep cloudberries and highlandHoney as inventory IDs. Zone 2 represents Windlands and zone 3 remains Tundra. Terrain and resource locations change with the new rings. Existing depletion, chests, equipment, harvest history and clearings persist.

Migrate terrainVersion 1 on read. Open a new blocking tile underneath the player. Return uninsulated travelers caught in the new Tundra to home. An active fight retains its old terrain at legacySite until departure, with safe return after victory if the site became too cold. A legacy ore encounter without room for both rewards leaves the strike unspent. No key reset required.

## v0.0.24 • 2026-12-17
Keep evercraft-v12 and terrainVersion 2. Migrate floraVersion 1 to 2 with millstone false and zero snowPie, unicornGrace and galeFeather in the pack and each chest. Validate station placement and counts. Keep grain as the flour ID. Rare returns use the existing absolute day in used. Optional halfHP, halfST and half_<crop> flags preserve rounding across reloads.

## v0.0.25 • Additive v12 fields
spikeCycle selects the seeded Meadow permutation. Absence retains a discovered legacy location. lastSpike excludes the preceding site on return. undefeated maps seen active boss positions to true. fight stores remaining HP. spikeWon records victory even if the item is stored. feastUntil is the exclusive turn limit for prepared food. Existing inventory and timers survive migration.

## v0.0.26 • Guardian extension
Keep schema 12 and evercraft-v12. Missing guardianVersion migrates to 1, with false guardianAmulet/amuletWorn and zero mycelialHeart/winterHeart/galeCore in every bag. Existing rare stacks never convert to guardian components. Existing active Gale Talon fights retain their fractional HP (round up from 1,800 to 600 max). Existing terrain, markers, timers and Spike's site persist. The amulet is owned gear, requires a built enchantment table and cannot be stored while worn. New encounters reserve space for both drops. A legacy full-pack battle may leave pendingGuardian at its marked site. Free pack space and gather there to claim the same victory's reward exactly once.

## v0.0.27 • Guardian combat rebalance
Keep schema 12 and evercraft-v12. guardianVersion 1 (including the prior missing-field migration) upgrades to 2. An active Gale Talon fight scales remaining HP proportionally from its previous maximum of 600 (1,800 for pre-guardian saves) to 360, rounding up. Other fights, inventories, timers, already-won battles and pending reward locations are unchanged.

## v0.0.28 • Harvest extension
Keep schema 12 and evercraft-v12; harvestVersion 1 is added on read when absent, no inventory changes. Optional chops is a map of seen live tree coordinates to completed chop counts (positive and below the biome's limit). Omit the map if empty. Felling deletes that coordinate, starts existing regrowth and grants wood. Each partial chop costs one turn and two stamina. A saved mimic on a partially chopped tree can resume without losing progress or duplicating loot. Mined counts may extend to 8; existing exhausted 5-strike deposits remain permanently depleted, existing non-exhausted deposits keep their counts. Food and damage are derived rules, not persisted. Active fights retain remaining enemy HP. No change to guardianVersion or vessel capacities.

## v0.0.29 • World extension
Schema 12 remains the data representation, with worldVersion 1 and world 1/2. Write evercraft-v13, read v13 first then v12 through v4. Earlier localStorage slots are never overwritten. Migrate existing victorious saves to a permanent, empty Mantle rank map, inherited outfit and owned lining; preserve old rewards and inventories. New ore/metal/food/boss stacks initialize to zero in all bags, advanced tool flags false, new ore practice counters zero. Mantle is present when spikeWon is true; resource keys only, positive safe integer ranks and representable costs/stat sums. No stored duplicate Mantle item. Optional negaWon is true only after defeating Nega Spike.
The active world's map fields seen, used, mined, cleared, oldTiles and optional chops, undefeated, pendingGuardian, lastSpike, spikeCycle, legacySite remain top-level. otherWorld contains the corresponding inactive-map records, swapped together at origin; the inactive world is validated on import. Seed is shared but world 2 uses a separate hash channel. Active coordinates and fight health remain top-level. All other state is shared: stats, perks, skills, inventory, timers, equipment, buildings. World 2 exhausted ore counts include 9/10/12. Existing World One mined counts and exhausted records remain valid. Nega toxic food uses separate stack IDs; clean flasks are unchanged because filtering consumes charcoal before filling, no tainted liquid stored. No real weather/disease timer.


## v0.0.30 • Additive schema 12 change

Keep evercraft-v13. healthPotion and manaPotion are ordinary nonnegative safe integer stacks in the pack and each chest. Missing fields default to zero before validation. No saved UI state. Existing copperFlask stores 0 after brewing, null only when absent.


## v0.0.35 • Additive active pit encounter
Schema 12 / worldVersion 1 retained. Optional top-level pitFight is the canonical coordinate string of a successfully cleared adjacent sandpit and requires an active positive fight HP no greater than that world's Wurm maximum. Validate adjacency, original barrier type and cleared marker. This is encounter state, never part of the inactive map. Victory, defeat and Recall remove the marker; the original filled pit remains in cleared. No duplicate harvest or encounter roll on save/reload. Older saves lack pitFight and remain valid. Existing map and tool IDs unchanged. Initialize waterLimit=256 and new-Mantle mantleBalance=2 as already supported by the loader.

## v0.0.36 • Additive combat spoils
Optional shared top-level combatSpoils maps permitted raw resource IDs to positive safe-integer quantities. Entries exist only when earned victory loot cannot fit in the pack; collecting subtracts entries, removes the object when empty and never overfills pack slots. The inactive map does not store a separate copy. Earlier saves omit the object. Existing pitFight and ordinary/guardian active fights remain valid. No save-key change.

## v0.0.37 • Balance only
No schema or storage key change. Previously owned tools remain owned; new prices apply only to future crafting. Previously-started copper mimic fights can finish the already-started harvest with a crude pick; new copper mining requires Fine pick or higher.

## v0.0.40 • Apiary extension, browser slot v14
Keep validated schema 12 and add apiaryVersion:1. Load evercraft-v14 first, then v13 and earlier; save only in v14 to protect the last pre-update slot. A legacy four-element colony array of null/last day migrates to eight records {queens,stored,progress}. Every non-null legacy queen becomes one colony; a ready jar from a built old apiary becomes one stored jar. Missing Silver/Gold flags initialize false. New food stacks nightBread, lungPastry, gripPie, glassPie and ashCake initialize to zero in all bags; existing food stays.

Each record has nonnegative integral queens, stored (at most 10 × queens) and progress (0–39); full or unhoused colonies have no progress, unhoused colonies no stored jars. No time stamps or real-time accrual. Silver requires World One apiary, Artisan and Spike victory; Gold requires Silver. Nega queens require Spike victory. queenSites is a world-local map of seen live final-chop hive positions to true. queenFight is optional true for the active queen battle, with normal positive fight HP; returning home clears only the active fight, not discovered queen sites. Existing pit/mimic/guardian fights retain their own state. Validated honey victory spoils can be saved if awaiting pack space.

## v0.0.41 • tool lifecycle extension
Schema 12 remains; browser key evercraft-v15 falls back through v14 and earlier. toolVersion=1 denotes the linear upgrade migration, and optional retiredStarter=true permanently hides the original starter item after replacement. No change to its historical tool identity. Prior ownership booleans remain but are false for consumed/obsolete tiers. Collapse existing duplicate tiers, remove their chest references, retain highest tier and move it to pack when replacing a carried obsolete tool; migrate equipped shovel to highest. Validate tool ownership and chest references; pick gates accept copper or any superior pick. The optional missing magicFlask is migrated to null for each bag. When present it is an integer 0–100, unique across pack and chests, requires Spike victory and Artisan/Furnace; ordinary flask capacities unchanged. No shared or duplicate water counter. Existing previous autosaves are not overwritten.

## v0.0.42 • Heal extension, browser slot v16
Schema 12 remains. Save under evercraft-v16 with v15 and earlier fallback. Add healVersion=1 and healTurns (integer 0–3): 0 ready; 3 second pulse pending; 2 or 1 remaining cooldown turns. Missing healVersion initializes both to 1 and 0 respectively. A positive healTurns requires the unique Magic Flask in the pack or a chest. Existing flask owners automatically unlock; no MP, HP, water or inventory migration beyond the new fields. The effect follows the hero between worlds and persists through reload; defeat clears it.

## v0.0.43 • Heal revision, browser slot v17
healVersion=2. healTurns is integer 0–4 (4 second pulse pending, 3/2/1 cooldown, 0 ready). For version 1 increment a positive phase by one, preserving its role and extending remaining cooldown by one; leave ready at zero. Missing version migrates to ready. Preserve v16 and older browser slots; parse still validates unique flask ownership for positive phases.

## v0.0.44 • Flame boundary and heat lining, browser slot v18
Retain schema 12. Add integer `flameLimit` (minimum/default 256) and boolean `heatLining` to shared state; true lining requires Spike victory, Artisan and Furnace. No extra inventory item. Missing flameLimit uses max(256, radius+1 of every discovered Nega tile), irrespective of which world is active. Existing World One waterLimit is unchanged. A legacy save without heatLining migrates to false; if its active player is in Howling Barrens, add optional `heatExpedition:true` to preserve that current expedition/encounter. This flag is valid only for an unlined active World Two traveler in zone 2, is removed upon leaving the zone, Recall/defeat or portal switching, and never grants inbound Waygate access. A new or subsequent expedition cannot enter without the upgrade. Validate current positions, map records, and Waygates against the independent finite wall. Keep v17 and earlier browser saves and read them only as fallbacks to v18.

## v0.0.45 • Browser persistence backend
No schema or game-state field changes. Primary: IndexedDB `Evercraft-saves` version 1, object store `saves`, key `current`, value is the same serialized schema-12 JSON string. The primary record replaces itself atomically on each save; a failed transaction leaves the previous committed value. When primary is empty, migrate the first existing legacy LocalStorage key evercraft-v18 down through evercraft-v4 on Continue. Never delete or rewrite those slots in an IndexedDB-capable browser. If IndexedDB is absent, the established v18 slot remains the compatibility fallback. If primary is inaccessible or corrupt, block automatic writes rather than silently using/overwriting stale legacy data; valid explicitly confirmed Import/New World can replace an open database. Loading/import validates through World.parse. Export retains the existing JSON format and captures live unsaved state. Explicit Save waits for transaction completion.

## v0.0.46 • Exchange extension
Retain schema 12, add `tradeVersion:1`, boolean `deliveryBox` and shared `delivery:{pending:{},ready:{}}`. Both maps contain only whitelisted raw-good IDs with positive safe integer quantities; combined pending+ready per ID must be safe integer. No queued/ready goods without box; box ownership requires Artisan and Furnace. A home sleep moves pending to ready exactly once; no timestamps, daily idle accrual or cached client-side currency. Funds are subtracted at order confirmation, pending and ready queues are included in the same atomic state record. Collection uses inventory safe-integer and slot checks; overflow remains ready. Unbuilt old saves initialize box false and empty queues. New stacks `rotwoodHoney`, `glassfrostHoney`, `hellfireHoney` initialize to zero in pack and every chest; old `ashHoney` unchanged. Eight existing colony records retain queens, progress and ready quantities; collection routes by independently tracked origin. New IDs valid as toxic foods, Mantle paths and persistent overflow combat spoils. Keep all map fields and otherWorld shared-state behavior unchanged. No new browser storage key, database or version; v0.0.45 transactional IndexedDB record and v18 fallback remain.

### v0.0.47 additive schema 12 extension
New fishVersion=1; goldCleats, ironRod, magicRod booleans (false on migration); frostfin, negaFrostfin, grilledFish, negaGrilledFish, fishsticks, negaFishsticks stack counts (zero on migration in pack and every chest). Existing cleats retained. Upgrades consume prior gear; invalid duplicate chains rejected. Optional fishFight holds the adjacent seeded ice hole coordinate, with existing fight HP; validated against actual hole, adjacency, rod and lining; cleared on victory, recall or defeat. Fish included in combatSpoils pending reward allowlist. Terrain change deterministic within former sheets; a legacy player standing on the new hole can walk away without reload damage. Existing save transaction unchanged.

### v0.0.48 additive fishing mastery extension
Retain schema 12 and IndexedDB record. fishVersion:2 adds shared skill.fishing, a nonnegative safe integer, initialized to zero on all pre-v48 saves (including valid fishVersion 1). All previous practice counters, gear, fish, positions, pending rewards and encounters remain unchanged. It increases by one on an ordinary completed fishing catch, not on blocked actions, boss encounters or spoil collection. No new terrain, storage keys, timestamps, animation state or outcome queue in saves; cast results are saved before the scene animation. World switching shares the practice counter.

### v0.0.49 additive Mantle protection extension
Schema 12 adds shared boolean beekeeperSuit, default false on pre-v49 saves. True requires Spike victory, Mantle, Artisan and Furnace, and persists across world switches, recall and reload. Craft consumes exact current recipe materials from the pack then home chests, once, without adding an inventory stack or equipment slot. Save format, storage keys and all existing state remain unchanged. No changes to queenFight or otherWorld map fields.
