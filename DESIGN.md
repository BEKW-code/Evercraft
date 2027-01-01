# Evercraft — Working Design

See HANDOFF.md for current scope. Earlier proposals below preserve design history.

## v0.0.1
Single portable HTML file with simulation state separated from rendering. Tile-based overworld; keyboard and on-screen movement; gather sticks and stones; inventory; stamina and XP; unlimited levels; sleep at starting location; at least one primitive tool recipe. Local persistence and portable validated save import/export. Accessible Errata reporting. Choose and document map dimensions, action costs, XP curve, recipe inputs and recovery values during implementation. Avoid softlocks when stamina runs out away from home.

## Later systems
Sleep quality upgrades; procedural cave with deepest unlocked floor as default entry and earlier tiers selectable; tier-specific enemies and materials; retreat with loot; agriculture and selling; fire and metallurgy; persistent modular vehicles; physical conveyors and routing; hybrid offline production with capacity and overflow; tower defense deferred. Do not implement all systems at once.

## Acceptance
Verify movement boundaries, gathering conservation, crafting input checks, stamina and sleep, leveling, save round trip, invalid import rejection, offline operation and accessible controls. Document actual test outcomes.

## The Fifty Oil Drum Doctrine — 2026-12-15
Fun outranks physical realism. Inventory is slot-based with stackable resources, including absurdly large objects. No weight limits, encumbrance or weight-based movement penalties. Exact stack sizes and slot counts remain open. Vehicles and storage upgrades must offer meaningful capabilities rather than relief from weight restrictions. Use realism only where it improves gameplay; reject simulation burdens that undermine enjoyment.

## Practice, Power and Production — 2026-12-15
- Oblivion-inspired use-based skill progression: meaningful actions award relevant skill experience; repeated practice improves yields, quality, efficiency and returns as appropriate to the discipline. No arbitrary skill level cap. General XP is separate from skill mastery. Exact curves, thresholds and anti-exploit rules are provisional.
- 7 Days to Die-inspired operating resources: augers, powered tools, vehicles and machinery consume appropriate fuel, battery charge or other energy. Refueling, charging and energy supply become useful production loops. No weight-based inventory restrictions.
- Mindustry-inspired backpressure: finite machine buffers, storage and transport throughput; blocked outputs can halt processing and propagate congestion upstream. Distinguish overflow losses from blocked flow according to component design. Expose bottlenecks and operating status to the player; enable routing, buffering and capacity upgrades. Exact simulation rates remain provisional.
- These are design requirements, not implemented features. Introduce use-based gathering progression in the first playable increment; defer powered machinery and industrial backpressure until their supporting systems exist.

## Awakening and equipment progression — 2026-12-15
New characters awaken without memory. Randomized starting clothing/loadout is generated once per new world and persisted. Clothing can modify inventory slots, stats, insulation and cooling; no permanent class restriction. Environmental access depends on appropriate protective gear (e.g. tundra cold protection). No gear durability or repair mechanics for now. Parasite Eve-inspired persistent item upgrades: improve existing gear or craft replacements; potential embroidery, linings, pockets, pins, studs, spikes, cooling and energy harvesting. Disgaea-inspired Item World exploration is a deferred optional idea, not current scope. Exact loot tables, modifiers and environmental thresholds remain provisional.

## Randomized awakening and consumables
New worlds roll starting clothing, tools, equipment, food and water once and persist the results. Ensure viable starting kits. Roguelike-inspired randomness and turn-based exploration; death/reset rules remain undecided. Food and water are core gameplay resources supporting health, stamina and mana recovery. Better foods and preparation provide better results; cooking skill and ingredient quality may improve returns. Exact hunger/thirst mechanics, recovery rates and mana uses remain open. No weight limits.

## Death — The Two Legacies
On death choose either retain leveled equipment and reset character progression to level zero, or retain character progression and receive a fresh randomized starting loadout instead of former gear. No corpse retrieval runs. Proposed interpretation: skill XP follows character XP; persistent world, stored resources, infrastructure and unlocked technology survive either choice. Confirm these details and carried non-equipment inventory treatment before implementation. No death mechanic implemented yet.

## Expedition risk and persistent construction
Confirmed: the home compound and player-built infrastructure survive either death choice. Resource acquisition involves meaningful risk relative to preparation and capabilities. Players learn through consequences and improve their means before attempting more demanding expeditions. Avoid arbitrary character-level gates; retain equipment-based environmental requirements. Specific hazards and balancing remain open.

## New Game Plus and Mercenaries-inspired replay
Confirmed feature direction: New Game Plus, inspired by Resident Evil (especially 4) and Mega Man, and a Mercenaries-inspired replay/challenge mode. New Game Plus allows a fresh playthrough with meaningful carryover from prior progression. Exact unlock conditions, carryover selection, world reset rules, difficulty scaling, challenge scoring and rewards remain undecided. These are distinct from ordinary death and the Two Legacies mechanic. Do not assume a mandatory campaign ending or finite progression cap. Deferred until core gameplay exists.

Food cannot be consumed when full; prevent ARK-style spam healing. Prototype uses a provisional 12-turn fullness interval and rejects eating when all three recovery pools are full. Future nutrition/satiety and gradual recovery balancing remain open.

## v0.0.2 • Phaser field • 2026-12-15

Phaser draws every scene, HUD and control. One walking sprite represents all outfits in this pass. Three visible depth lanes scroll across the unbounded seeded tile field. A tap queues horizontal then vertical turns and stops at obstructions. A pond tap stops at shore. A held arrow repeats. The scene switches at maximum absolute coordinate 12, 24 and 36. A lining costs 5 fiber and 2 wood and unlocks the tundra.

Movement costs 1 stamina and one turn. Harvest costs 2 stamina and one turn. Berries, mushrooms, roots and cloudberries share a food stack. Respawn takes 30 turns for food, 60 for trees, 24 for fiber, 40 for sticks and 80 for stone. Each harvest earns 1 XP. Each 10 XP gives a level and 2 max stamina. Every 5 harvests per material add one to future yields. Base yields are one, three for wood or three with a pick on rock or knife on fiber. Trees require Hatchet or axe. Crafting costs one turn and one stamina. See src/world.js for recipes.

BDUs give 15 extra stamina, robes give 20 extra mana, overalls give two extra slots. Six material stacks currently fit every pack. Gear is equipped separately. Eating restores up to 25 stamina, 10 HP and 8 mana. Drinking restores up to 20 stamina. Sleeping advances 20 turns and one day, refilling all pools. Away from home at 2 stamina or less, field camp advances 12 turns and sets stamina to 12.

## v0.0.3 • Hearth & Horizon • 2026-12-16

This increment supersedes the previous field distances, passive tools and fullness rule. Forest, Highlands and Tundra begin at Chebyshev distances 48, 96 and 144. Seed and resource locations persist. The map remembers a radius of approximately three tiles after each step. The map displays current harvest availability in explored areas. Recall spends 80 MP and one turn to return to origin. Already home and insufficient mana cost nothing. The future battle escape should use the same spell. Combat and potions remain deferred.

One hand slot, one clothing slot and one insulation slot are active at a time. Hatchet cuts trees. Hammer gets two stones and shovel gathers two food before practice bonuses. Fine tools yield five wood, stones or fiber. A lining cannot be removed in the tundra. Meals use a four-second wall clock cooldown and require missing stamina. Home sleep clears digestion. Other recovery amounts remain unchanged.

Build at the origin, with fixed positions. A shack adds 20 to the stamina cap. Workbench allows tailoring. Both unlock workshop construction. The workshop enables fine tools. Build any number of ten-slot chests with a shared overview. Stack size has no gameplay limit. Recipes consume carried materials before home storage. Trail crafting cannot use storage. Recipe inputs in src/world.js are ordered sticks, stones, fiber, wood.

## v0.0.4 • Room to Grow • 2026-12-16

At home, tap either completed building to enter a separate room scene. Place by selecting an item and a destination. The shack has six spaces. A cottage adds three. Decorations may be stored and placed again for free. Beds upgrade in place. Straw, wooden and quilted tiers give 10, 25 and 45 extra stamina after sleep. The highest bed in use sets the bonus, which persists across days without stacking. The original shack bonus remains. Workshop stations open tools, outfits and fine tools, with field menu shortcuts retained. Resource density and regrowth are unchanged.

Harvesting still trains material skills. XP now comes from surveying newly revealed tiles (1 per 25), structures including the first chest and cottage (12), other gear and beds (6), decor and subsequent chests (2). Level L requires 25L + 5L² lifetime XP. Each level grants three points worth 5 health, stamina or mana each. Perk points arrive every five levels. Each rank of Focus restores 1 MP per step, Thrift subtracts one from each nonzero recipe ingredient down to a minimum of one, and Harvest adds one unit to each yield. Spending is immediate and permanent within the save.

## v0.0.5 • Earn Your Keep

World generation checks walkable starter supplies within ten tiles of home. Loose stones and exhausted outcrops are finite. Only a pick can work an outcrop. Food, fiber and trees recover after 4, 5 and 14 game days respectively. Branches near mature trees renew after 3 days. Scattered sticks elsewhere are finite. Harvest practice improves renewable yields and mining every twelve uses. Loose stone yields one or two with a hammer.

Raw wood supports primitive construction. The crude bench mills lumber and cuts stone. A workshop houses the bench and enables charcoal and the spindle. Thread enables the carpenter upgrade. Parts allow a loom, cloth and masonry lead to artisan work, and brocade supports the best bed. Upgrading keeps the bench position. A crafting action costs one turn and no stamina. Refining earns no repeat XP. See src/world.js for costs and README for controls.

## v0.0.6 • Gathering and balance

Use the highest-yield carried tool per resource without an equip turn. Trees still require an axe or hatchet and deposits still require a pick. Recipe price is twice the previous discounted amount, minimum two per ingredient. Refinement costs compound across chains. Recheck late-game pacing with players.

## v0.0.7 • Provisions
Each foraged food has a distinct inventory ID. Gathering still trains the shared food skill. Meals retain their recovery and cooldown. The field displays combined portions and sips for quick actions. All existing ponds remain fresh. A flask and a wooden canteen hold 3 and 6 sips respectively, one of each per world. Drink directly or refill from shore. Gear occupies a separate collection. Pack capacity checks include empty containers, transfers and crafting after ingredient consumption. A full pack can add to existing stacks. Removing overalls requires fitting into 16 slots first.

## v0.0.8 • The first metals
The Forest and Tundra each convert a 1.5% band of previously bare terrain to copper and iron respectively. Ore follows the outcrop five-strike rule. No respawns. Practice is separate per metal. Stone and fine picks can mine copper. Copper or iron picks can mine iron. Coat lining protects against the cold. A furnace is a movable workshop station and burns charcoal per ingot. Tools persist and auto-selection favors iron, copper, fine, then stone. Pack counts belong on Bag and in inventory. Action feedback expires after 2.2 seconds.

## 2026-12-16 • v0.0.9

Each tier upgrades parts and masonry in batches. Every metal tool consumes matching parts. Picks and hammers also use matching masonry. Permanent home campfire and copper pot unlock cooking. Each batch consumes kindling. Hoes precede farming.

Each stored gear item uses one chest slot. Gear in storage is unavailable for gathering or equipping. Owned flags still prevent duplicate crafting.

## v0.0.11 • Expedition planning
New ponds span five by seven tiles, rotated by seed, with dry travel corridors. A nearby source supports early crafting. Pond frequency decreases exponentially with distance to a 3.5% chance per 16×16 cell. Field camping, shore recovery and carried sips are unchanged for playtesting. Successful harvesting saves immediately. The visual result appears at contact unless interrupted by a redraw.

## v0.0.12 • Wild wheat and tools
Retire the hand slot. Only clothing and lining toggle. Tools work from the pack and can go straight into storage. Wild wheat occupies previously clear Highland ground. Reap with the best carried sickle. Apply standard metal yields, practice and harvest bonuses. Regrowth takes five days. Wheat is a material. Cultivation remains future work.

## 2026-12-16 • Crafting and pack
Prioritize unlocked tool tiers. Keep lower tiers reachable. Hide absent items while retaining empty owned vessels. Batch selectors multiply recipe runs, costs, outputs and turns. Check the entire bill and available slots before spending. MAX uses available materials including home storage and resets to single after success.

## 2026-12-16 • Craft House
Upgrade in place after artisan and furnace. Charge the house and each station independently using T3 parts and masonry at the agreed pre-perk prices in README. The player chooses station order. Mill wheat at the bench. The oven makes health-first meals, the copper pot stamina-first meals. Only block eating for full stats when both HP and stamina are full. No new combat mechanics. Potion and Tier I enchantment recipes await design.

## Mimics • v0.0.15
Roll once per eligible gather, including individual mining attempts. Each attack draws a counter unless it wins. Eating successfully costs a turn. Recall spends 80 MP. The strongest carried implement attacks automatically. Worn clothing absorbs two and equipped lining another three. Base damage is 5 plus 5 per biome beyond Meadow plus one per 12 tiles of Chebyshev distance. Damage bottoms out at one. Defeat leaves the resource untouched and retains gear. These are playtest values.

## Quick eat • v0.0.16
Prepared meals come first. Rank by the missing stat, or combined capped gain when both are low, breaking ties by total potency then HP. In battle prioritize healing when injured. Explicit Food or Pack selection overrides ranking.

## Expedition flasks • v0.0.17
High-cost optional travel upgrades. Each metal flask occupies one slot even when empty, with one per metal across the pack and all chests. Both can travel together. Standard Thrift applies.

## Wild hives • v0.0.18
Hives use an independent coordinate roll at 10% on live trees. Reserve room for both stacks before an encounter. A mimic takes precedence. Otherwise chop once for wood, one jar and one sting worth 0/8/18/34 HP by biome. Queen chance is 2% per eligible hive. Retain one queen per biome. Collect one jar per colony per day at home with no backlog. Bee gear remains future work. Sand pits and thorns are planned for permanent clearing, separate from tree regrowth.

## v0.0.19 • 2026-12-17
Short rows leave room to go around. The first ten tiles from home stay free of new barriers. Clearing costs one turn and one stamina and reveals the underlying tile. Movement pauses on clearing to avoid spending stones down a whole row. Shovel selection only gates pits. Other gathering remains automatic.

## KAN and construction • v0.0.20
Compare the Craft House against the original Workshop in assets/build.webp. Keep its terracotta tiles, oak framing, metal fittings, deep shadows and three-quarter view. Use the same art in the world, rooms, inventory and recipes. Tier 1 is the structures list. Apply the 10× multiplier after the existing price formula including Thrift. Upgrades, tools, processing and cooking retain prior prices.

## Rare flora • v0.0.21
Each 32×32 square has one candidate site with a seven-tile margin. A site must have an eligible ground roll, clear of water and obstacles. Forest supports Glow Cap, tundra supports Frost Bloom. Each plant yields one collectible for two stamina without a random loot or combat roll. Plants return after 30 game days. No recipe or consumption effect yet.

## Mimic frequency • v0.0.22
Each eligible gather rolls independently at 1.25%. Rare plant pickups and post-combat rewards bypass that roll.

## v0.0.23 • 2026-12-17
Use square distance from home. The Meadow ends with thorns at 47. Forest thorns at 94 and sand pits at 95 require two different copper tools. Tundra starts at 96 with iron accessible before any iron gate. Ice sheets have dry margins, so players can approach iron without cleats. One slide spends one movement action, reveals crossed cells and cancels queued steps. Thorns stop held travel. A lethal hit returns the player home at 1 HP. The Ice Wall occupies 191. Windlands starts at 192 and inherits Highland resources and backdrop. Tier 1 bills stay unchanged. Desert, boat crossing, Salvage Lands and the Crystal Forest remain proposals.

## v0.0.24 • 2026-12-17
The millstone occupies the ninth Craft House space. Its parts and masonry cost four oven bills and its 50 iron ingots are fixed. Plain bread provides balanced recovery. Berry jam favors healing through berry bread and snowberry jelly favors stamina through pie. The Meadow has one seeded flower and Windlands has one feather candidate per 64×64 square, skipping occupied sites. Neither is edible. Both use the safe rare gather path and a seeded 30–50 day return.

## v0.0.25 • Legendary harvests
One randomized Meadow site per cycle, including eligible tiles beside home. Gather initiates combat. Spike has 10,000 HP and 80 base damage. Gale Talon has 1,800 HP and 32 base damage. Boss strikes by the player scale with level plus one. Berry bread or snowberry pie doubles those strikes for 20 turns or until sleep. Loss and recall preserve the site. Winning grants the material and starts a 30–50 day cooldown. Spike's first successful harvest wins the game and allows continued play.

## v0.0.26 • Guardian Key
Forest Mycelial Monarch (120 HP, 10 base damage), Tundra Winter Widow (300 HP, 18 base damage) and Windlands Gale Talon (600 HP, 26 base damage) use the existing level-scaled boss attack and prepared-food bonus. No forced fights or hard level/tool gate. Existing rare sites stay fixed and all return in 30–50 days after reward collection. A successful regional fight yields the existing rare resource and one unique key component. The Guardian Amulet recipe requires exactly one Mycelial Heart, Winter Heart and Gale Core, with no Thrift discount. An independent equipment toggle controls complete Spike-specific damage immunity. Spike has 10,000 HP and 1,000 base damage. Victory records completion of the landscape progression. The later hostile world, equipment expansion, commerce and automation are intended future systems.

## v0.0.27 • KAN and guardian balance
The detailed 32-bit arcade-era fantasy visual standard applies to characters, monsters, crafting, resources, loot and UI. Original wizard/build assets are unchanged. The guardian atlas is used consistently across field, battle and inventory. Regional guardian player damage is floor(toolPower × (1 + level/(level+6))), doubled when feasted. This retains meaningful gear and level progression without two-shot Winter Widow kills even with extreme level and iron gear. Regional HP: 120/300/360; raw counter damage: 10/18/26. Spike retains 10,000 HP, 1,000 base damage, original level multiplier and exact amulet immunity. No new tool or level gate.

## v0.0.28 • Earned Progression
Keep all existing gear, XP and uncapped material skill and perk progression. Regional boss base counter damage doubles to 20, 36 and 52; ordinary mimic scaling changes to 1.35× after armor. Spike and its amulet are fixed. Tree chop counts by geographic ring are Meadow 2, Forest 3, Tundra 4, Windlands 5. Every eligible chop can wake a mimic; victory completes that strike, and only the final chop yields wood and trains wood skill once. Persist partial progress; regrowth still occurs fourteen days after felling. Reserve harvest pack space before each roll. Hive rewards and sting occur only on a normal finishing chop. Outcrops stay five strikes; copper six, iron eight. Copper/iron picks on iron ore yield 2/3 base per strike respectively, plus unchanged ore-specific skill and Harvest bonuses. No durability or weight mechanics. Raw food remains 5 HP; jam 15, jelly/stew 20, bread 30, berry bread 40, pie 50. Stamina values and feast/cooldown unchanged. Flask base price 500 iron with 50 sips; actual bill uses existing pricing multiplier. Keep copper unchanged.

## v0.0.29 • Mantle of Unicorn and Nega World
Defeating World One Spike awards the permanent Mantle and opens a reversible portal at home. No additional clothing/lining pieces are needed: existing outfit benefit and owned lining are inherited; the earned amulet becomes part of World One Spike protection. Existing tools, XP, inventory and buildings remain. Every stackable resource has its own path (65 currently, excluding unique water vessels). Ranks have no gameplay cap; base cost × (next rank)², consumed from pack then chests at home. Path effects contribute to attack, armor, max HP/ST/MP, ward, meal healing, mana per step, and inventory slots; multiple paths can share a stat but have separate ranks and costs. Defense and ward leave at least 1 damage from hostile effects, except explicit World One Spike immunity. Numerical representation is bounded by safe integers. Resource and gear progression remains use-based.
World Two is a higher-risk expedition dimension with independent terrain/depletion/discovery records and the same action verbs. Portal at (0,0), free return at the origin, Recall or defeat otherwise sends the player home while preserving loot and gear. It has no second permanent home; all stations and healing sleep remain World One. New gear requires original crafting chain. Nether Meadow supplies ordinary copper and iron. Rotwood silver needs iron pick, Ash Tundra gold needs silver pick, Howling Barrens platinum needs gold pick. Nega ore strikes 9/10/12 and yields 2+ tool-tier advantage plus existing uncapped practice/perks. Gold or platinum pick breaches Nega Shatter Wall. Common base resource IDs stay shared with World One. Food and new metals are separate resources. Every fourth normal movement action and successful ordinary gather/chop risks exposure damage; ward and armor mitigate. Nega mimic rate 5.5%, damage and HP ramp by geographic ring. No continuous real-time disease/whiteout system yet. Ponds are tainted; direct drinking harms and gives 10 stamina, one charcoal filters each filled flask; carried clean water stays clean. Nega raw forage and Ash honey are unsafe. Neutralize at an existing Alchemy bench and campfire with charcoal/kindling; safe foods heal 55–75 HP. Nega beehives return Ash honey rather than queens. Rot Sovereign, Glass Widow, Howl Talon and Nega Spike reuse approved guardian silhouettes and have distinct rewards. Nega Spike does not share World One amulet immunity. The four bosses' provisional stats are 480/800/1200/6000 HP and 75/110/145/185 base counter damage. Victory is recorded; no new world opened.


## v0.0.30 • 2026-12-19 • Iron Age alchemy

At the Alchemy bench or Craft → Alchemy, each single brew drains 20 sips from a carried full copper flask and keeps the vessel. Health uses 250 berries and 250 mushrooms for 75 HP. Mana uses 250 snowberries and 250 wild roots for 50 MP. Fixed ingot costs are 250 copper and 500 iron, with existing parts costs and capacities unchanged. Tap a potion in Pack or use P in battle, then 1 for health or 2 for mana. Back or Escape cancels for free. Drinking takes a turn including the normal counterattack. No consumption at full stat. Mantle paths start at one potion for five matching max points.


## v0.0.31 • 2026-12-19 • Direct battle potions

Tap HP or MP on the combat bar or press 1 or 2 respectively. Counts total all carried doses of each type. Empty or full-stat controls are disabled. Combat uses the highest base restoration for the chosen stat from the pack, even for small deficits. No chest access or automatic substitution between stats. Successful use still takes one turn. Map use remains item-specific in Pack. No new tiers, recipes, balance or save changes.


## v0.0.35 • Nega environmental progression
World Two repeats World One's equipment-driven access but escalates the material tier. Chronological gates: iron sickle before Rotwood, silver sickle and silver shovel/three stones before Ash Tundra, gold pick at Shatter Wall. Local Ash Tundra thorns require gold sickle and harvest iron ore with fiber. Rotwood brambles return copper ore with fiber; Nether thorns return sticks and fiber. For Nega brambles, the material rank (iron 3, silver 4, gold 5, platinum 6) grants 2×(rank−1) fiber and rank−1 secondary units. No forced re-clearing of existing paths. Gold-or-better sickle is needed for wheat in Howling Barrens. No additional world or changes to the greenhouse, food or Mantle economy.
Sandpit fill is a one-step action that spends three stones and one stamina; on a successful fill roll 8% for a Sand Wurm. Wurm HP/counterattack before defense: 55/18 World One, 300/65 Nega; successful battle awards 6 or 18 XP. Defeat/Recall preserves the filled pit, clears the encounter and follows existing return rules. Unprepared Nega contact is 22 HP base mitigated by ward, with no charge for failing the gate. Balance rates are first-pass choices pending player feedback.

## v0.0.36 • Combat spoils
All ordinary mimic victories guarantee a resource-specific bonus independent of ordinary harvest completion. In geographic order (Meadow, Forest, Tundra, Windlands) the bonus itself is 2/4/6/8 in World One and 10/12/14/16 in World Two. Ordinary harvest yields and practice, including partial tree chops, are unchanged. Guardians retain their unique reward mechanism. World One Sand Worm and World Two Nega Sand Wurm use 3% and 5% fill encounter rates, respectively; victory grants 6 stones + 3 copper ore or 12 stones + 5 silver ore, respectively, in addition to existing XP. Loot that cannot fit is safely queued and collectible using the existing field action after opening pack space. The numbers are first-pass balancing decisions.

## v0.0.37 • Tool progression
Stone axe, pick, knife and sickle cost 10× their previous calculated prices after Thrift; the three fine tools and 35 metal tools cost 2×. Starter gear cannot be crafted; ice cleats are traversal gear and retain their price. Copper mining is gated at Fine pick (Artisan), or better. Coarse stone picks remain useful on ordinary deposits. No changes to higher ore gates, harvest rates, combat spoils, buildings or equipment ownership. Legacy copper mimic encounters already begun with a stone pick may complete their interrupted harvest once.

## v0.0.40 • Queen of the Hive — supersedes daily apiary / Nega cooking rules
Hives retain their seeded 10% appearance and ordinary regional sting/honey. The final valid chop checks the ordinary mimic first, then a 3% queen roll. Once found, the queen persists at that hive until victory, including after Recall, defeat, saves and world switches. Winning secures a permanent queen count for that region, completes the chop and grants one jar; another queen can be found at a naturally regrown hive. Meadow boss: 55 HP, 12 base counter damage; other regions 145/320/235 HP and 24/54/38 damage. Nega queens: 380/660/1300/950 HP and 62/92/160/125 damage in stable zone-ID order (Meadow, Forest, Windlands, Tundra). Existing guardian weapon/level/feast scaling applies.

Each of eight regional colony records tracks queens, stored jars and progress. Wood houses all four World One regions; Silver houses the first two Nega regions; Gold houses the last two. Nega colonies output the existing Ash honey stack. Each successful movement action (one ice slide counts as one action) advances housed colonies once. Every 40 advances produces one jar per queen until ten jars per queen are stored; full colonies do not bank progress. Home-only collection into the pack is atomic; a full pack leaves the honey in the hive. Rest, crafting, failed movement, idle/offline play and teleporting do not advance production. No additional wall clock. Queening and upgrades are additive; a new queen is automatically secured, not a new inventory slot. Scrap the former one-queen/day model.

Cook houses all preparations, including neutralized Nega foods at the existing pot and campfire. The oven uses flour, prepared Nega food and kindling for five corresponding baked goods. Alchemy is potion-only. World Two baked goods heal 80/85/90/95/100 HP and restore 70/75/80/85/90 stamina, with the existing baked feast buff. All new foods have existing Mantle food enchantment rules. All new numeric values are initial playtest balance, not final calibration.

## v0.0.41 tool lifecycle and filtered water
A crafted tool is a stepping stone, not a spare inventory product. Each family is a linear progression; after successful upgrade, remove the previous item from pack/chest, preserving shovel equipment. Craft UI offers the next tier only; an owned tool is displayed in Gear, not as a redundant recipe. Starter gear is retained only until the corresponding first crafted tool, without imposing random starter items as a recipe gate. Migrate established saves to the highest earned tier, bringing a stored highest tier into the pack if it replaces a carried obsolete item. Existing other-tool material pricing and traversal gates stay unchanged. The post-Spike Magic Flask (250 silver, 150 gold, 100 platinum, 50 Parts III) is a 100-sip vessel; a carried one makes direct Nega pond drinking safe and fills all carried vessels on a fill action without charcoal. Copper/iron vessels remain separate for expanded range; chest-stored vessels neither fill nor confer filtering.

## v0.0.42 • Magic Flask: Heal
The expensive Magic Flask unlocks Heal as a new reason to invest in mana. Possession anywhere in the unique flask's pack/chest lifecycle qualifies, including legacy saves. 30 MP per cast, 50 HP on the casting turn and 50 HP on the following consumed turn, capped at max HP. Two additional consumed turns of cooldown follow the second pulse. No stacking, no time-based cooldown, and no spending MP on rejected casts. In battle Heal is an action and takes the ordinary counterattack; a pending second pulse precedes the next ordinary counterattack. Winning a fight counts as an action even if its harvest fails. Defeat clears the effect. Outside battle, the existing turn counter determines progression; resting and other multi-turn actions consume their existing turn count. Potions, water cost, food, mana regeneration and teleport costs retain current values. Field and battle provide a Heal button and key 3; display pending pulse/cooldown.

## v0.0.43 • Heal balance revision
Supersedes the v0.0.42 healing values: 250 HP per pulse (up to 500 HP total), still 30 MP; three consumed turns of cooldown after the second pulse. Casting/retaliation, flask unlock, field access and all other mechanics are unchanged. Button explicitly labels cost as 30 MP.

## v0.0.44 • Nega Windlands environmental gate
Howling Barrens is Nega Windlands. Match the Water Wall with an impassable Wall of Flame at Chebyshev radius 256 (new worlds). The boundary is nonharvestable and cannot be crossed even with the Mantle upgrade or by Waygate. For legacy explored maps only, expand the finite radius beyond every previously revealed tile; preserve prior encounters, routes and progress. The World One limit and environment remain unchanged.

Entering radius 192+ in World Two requires heat-resistant lining. The Shatter Wall at 191 retains its gold/platinum pick gate. Gold is available in Ash Tundra before this heat gate and silver in Rotwood. Craft once at World One home under Gear, after Spike with Artisan and Furnace: fixed 150 silver ingots, 100 gold ingots, 50 Parts III (no Thrift discount). These are first-pass balance values chosen to provide substantial late-tier work without requiring platinum from the restricted biome. The upgrade is permanently integrated into the Mantle, not replaceable clothing or a pack/chest slot, and contributes no armor, ward, attack, food, or HP bonus. A legacy unlined active expedition may finish or exit without losing progress; no new entrance or inbound Waygate until upgraded. No changes to the current combat/exposure or resource economy. The fire wall uses original artwork matching the KAN Water Wall composition and the lining uses original silver/gold sprite matching the equipment atlas.

## v0.0.45 • Durable autosave
Retain the entire schema and the player's existing legacy LocalStorage snapshots. Use IndexedDB database Evercraft-saves (version 1), store saves, key current as the primary durable autosave. Open/read it before enabling Continue. If the primary is absent, read the newest existing legacy slot (v18 through v4); commit on Continue. Never auto-write a stale legacy record over an inaccessible or corrupt primary; a legacy copy may be displayed only with a warning/read-only autosave. When IndexedDB is genuinely absent, continue using the established v18 LocalStorage slot; do not create a new slot for each version. Never clear storage.

Capture each state synchronously before issuing readwrite transactions; transaction completion is the confirmed commit, not a successful individual request. Preserve the previous record when a write aborts. On failure retain in-memory play/export and show error; confirmation precedes deliberate replacement or discarding unsaved progress. Page-hide/visibility-change flush pending walks and unload confirmation is best-effort, not a guarantee. Menu Save waits for the commit; portable JSON remains unchanged. Progress already lost before the hotfix cannot be regenerated without an export or known resource amounts.

## v0.0.46 • The Apiarist's Exchange
Honey is a region-specific alchemical commodity, not coins. Traders prize its magical properties and transport raw goods overnight. Unlock commerce with an Iron delivery box (Artisan, Furnace; 100 iron, 50 Parts III, 50 Masonry III, 40 lumber pre-Thrift). This is a permanent home station, no repair burden or inventory slot. Pay by exact regional honey, from pack/chests at home; order quantities are integral. Every jar buys one chosen bundle. Common rates escalate by biome (see README table); biome-specific crops and ores require the appropriate honey. Only raw goods, not refined materials, food, equipment, bosses, queens or other honey. No resale, arbitrary spending bonus, passive delivery or practice/XP gain. Iron ore remains gated by existing copper pick ownership. A successful home sleep moves all pending raw materials to ready stock; field camps and movement do not. Uncollected stock can accumulate safely; collecting requires pack space and never destroys goods. There is no hard daily order limit: intentionally permit players to specialize in movement-driven beekeeping, while keeping rarity, housing, production and construction as earned progression.

Clover/Thorn/Frost/Storm are the existing World One honey stacks with new display names. Ash keeps its historical ID and is Nether Meadow honey. New Rotwood, Glassfrost and Hellfire honey stacks are independent; direct hive harvest, queen loot, colony collection, bag, storage and Mantle all use the same ID and regional tint. No loss of old pooled Ash or independent colony stock. All raw Nega honeys retain the Ash poison effects; all feed the existing purified honey recipe, selecting the largest held type (including home chests); ties retain earlier index, Ash first. This avoids four redundant meals. Normal Nega stings rise to 45, 75, 110, 150 HP in geographic order plus ordinary exposure; direct sting damage remains the existing unmitigated hive cost, not guardian counterattack damage. All prior queen HP/counters, encounter rates and honey production unchanged. First-pass rates and stings await live calibration; no other gameplay rebalance.

### Beneath the Ice — v0.0.47
Two cold biomes only. Seed one interior hole on each existing ice sheet. Unupgraded cleats are World One traction; upgraded cleats consume their predecessor and hold both worlds. Holes cost flat 50/90 HP even with traction; slide stops at last safe tile. One fishing action consumes 15/20 ST instead of a timing game, keeps water/food relevant. Iron rod 79% fish, 20% biome salvage (never ore), 1% fight; magic rod 99% fish, 1% fight. Rare enemies reward 15 local fish and XP, no essential key. Fish dishes reuse equal-tier nutrition; raw Ash Tundra fish toxic. No sale or exchange of fish added. Exact initial bills and tuning in README; player-test pacing may adjust later.

### Fishing Mastery — v0.0.48
From the player's v47 field trial: the amount of fish was generous, salvage felt stagnant, repeated casting lacked visual satisfaction. Iron rod outcome cutoffs are 0.01 boss, 0.50 fish/salvage; four equally likely salvage types. The magic rod remains the specialized guaranteed-fish rod except the original 1% encounter. Every ordinary successful cast (fish or salvage) increments shared Fishing practice; salvage uses the same +1 per 12 practice slope as gathering, no extra Harvest perk multiplier. Fish yield stays exactly one. The cast that earns a rank still gives the old yield; the next cast benefits. No change to 15/20 ST, ore exclusion, boss fight/loot or cooking. Animation lasts 600 ms for a catch and 460 ms for an encounter, one accepted input per cast and no waiting minigame; actual state is saved first. Original item/rod frames reused, reduced-motion static outcome supported.

### The Beekeeper’s Suit — v0.0.49
The player wanted ordinary bee damage to remain meaningful until a substantial late-game textile endeavor. After Spike, one permanent Mantle upgrade crafted at World One home Artisan with Furnace requires 2,500 thread, 500 brocade, 250 silver, 150 gold, 100 platinum, 50 Parts III before Thrift. Use the delivery-box pricing convention (one per Thrift rank, minimum one, no extra multiplier). No separate inventory slot, durability, equip toggle, generic armor or ward bonus. Ordinary sting cost becomes zero across all eight species; general Nega exposure, queen combat/odds and mimic attacks remain independent. Raw yield, apiary and queen acquisition are unchanged. Gear card and Mantle status communicate ownership.
