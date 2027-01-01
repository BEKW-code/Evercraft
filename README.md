# EVERCRAFT

## v0.0.49 • 2027-01-01 • The Beekeeper’s Suit
[Play Evercraft — current build](https://bekw-code.github.io/Evercraft/)

After Spike, craft the **Beekeeper’s Suit** at the World One home Artisan (Furnace required) in Craft → Gear. It is a permanent Mantle upgrade, not a separate carried item. Bill before Thrift: 2,500 thread, 500 brocade, 250 silver, 150 gold, 100 platinum and 50 Parts III. As with the delivery box, each Thrift rank subtracts one from each listed ingredient (minimum one); no hidden crafting multiplier. Pack and home chest stock can be combined. Once installed it protects against ordinary bee stings in every biome of both worlds. Hives still yield the same honey and wood; mimic and queen encounter chances, queen stats, retaliation, colony production and general Nega exposure remain unchanged. See the installed status in the Mantle screen. No free upgrade on an old save.

## v0.0.48 • 2027-01-01 • Fishing Mastery
[Play Evercraft — current build](https://bekw-code.github.io/Evercraft/)

Ice fishing now has a short 600 ms cast, line and splash, followed by the real caught item and quantity rising from the targeted hole. One accepted input = one cast; repeated input during the brief presentation is ignored, not queued. It still costs the same stamina, requires no timing or bait, and saves the result before motion. Reduced-motion mode shows a stationary result. Boss casts reveal the encounter after a short 460 ms cast.

Iron rod now rolls **49% fish / 50% salvage / 1% Frostmaw**. Every ordinary successful cast advances shared Fishing practice, whether it yields fish or salvage; every 12 completed catches adds +1 to any later salvage yield (1 → 2 → 3…). Fish stay at one per catch regardless of practice. Magic rod retains 99% fish / 1% boss, with no salvage, unchanged equipment bills, stamina costs, food values and boss rewards. See practice and salvage multiplier beside a hole or tap the rod in Gear. Existing saves initialize Fishing practice at zero without altering earlier skills, fish or gear.

## v0.0.47 • 2027-01-01 • Beneath the Ice
[Play Evercraft — current build](https://bekw-code.github.io/Evercraft/)

Existing ice sheets in both cold regions now contain a seeded, visible fishing hole. Sliding into or deliberately stepping into a hole stops you on the last safe tile and costs exactly **50 HP in Tundra / 90 HP in Ash Tundra**, regardless of armor; lethal falls use the existing return-home penalty. The original cleats give traction only in World One. At the Artisan with Furnace and Nega access, upgrade them to silver-gold cleats (100 silver, 75 gold, 25 Parts III; consumes old cleats). Upgraded cleats work in both worlds; intentionally stepping into a hole remains hazardous. No new save or discarding your old cleats is required.

Fish only beside an ice hole: tap the adjacent hole or use Fish/E. Each cast is one action (15 ST in World One, 20 ST in World Two), no bait or waiting. Forge the iron rod at the Artisan (50 iron, 120 thread, 30 wood; Furnace required). Iron rod: 79% fish, 20% one local non-ore salvage item (twigs, wood, fiber or local berries), 1% optional Frostmaw fight. Magic rod: 250 silver, 150 gold, 100 platinum, 50 Parts III and your iron rod; 99% fish, 1% optional fight. Defeat Frostmaw (360 HP) or Nega Frostmaw (1,000 HP) for 15 local fish and XP, not a progression key. Fish raw/prepared/baked mirror the existing berry, jelly and pie nutrition in each cold biome; raw Nega fish is toxic until cooked. Fish does not replace the gathering economy, and casting costs more stamina than a raw catch restores. Old saves retain all resources, equipment and discovery; new items initialize empty.

## v0.0.46 • 2027-01-01 • The Apiarist's Exchange
[Play Evercraft — current build](https://bekw-code.github.io/Evercraft/)

Build the permanent **Iron delivery box** in Craft → Build at World One home. Artisan and Furnace required; 100 iron ingots, 50 Parts III, 50 Masonry III and 40 lumber before Thrift (no extra hidden multiplier). Tap the box at home, use X, or choose Exchange in the home menu. Select a honey, batch (1/5/10/MAX), raw good and confirm. Payment is taken from pack then home chests. Sleep at home to dispatch the overnight order; the morning delivery can be collected stack by stack. Pending and uncollected deliveries persist across save/reload and are not lost to a full pack. Movement, field camping and offline time cannot deliver goods.

| Honey (biome) | Twigs | Wood / stone / fiber | Regional goods (one bundle per jar) |
|---|---:|---:|---|
| Clover (Meadow) | 12 | 8 | 8 berries |
| Thorn (Forest) | 18 | 12 | 8 mushrooms or 3 copper ore |
| Frost (Tundra) | 24 | 16 | 8 snowberries or 4 iron ore |
| Storm (Windlands) | 30 | 20 | 10 wheat, 8 roots or 4 iron ore |
| Ash (Nether Meadow) | 36 | 24 | 12 bileberries, 3 copper ore or 4 iron ore |
| Rotwood | 48 | 32 | 12 lungcaps or 5 silver ore |
| Glassfrost (Ash Tundra) | 60 | 40 | 12 glassberries or 6 gold ore |
| Hellfire (Howling Barrens) | 72 | 48 | 12 grip roots, 15 wheat or 7 platinum ore |

One jar buys one bundle, not all listed goods. No refined goods, gear, guardians, queens or honey for sale; no resale/conversion. Iron ore retains the existing copper-pick-or-better ownership requirement. Four World Two colonies now yield their own honey (including wild hive and queen loot); old pooled Ash honey remains Ash honey, while stored colony jars retain their provenance. All four raw Nega honeys are toxic and can be cooked into the existing purified honey dish; the ingredient displayed in Cook uses the largest available regional honey stock (ties favor Ash). New honeys have the same food-healing Mantle pathway as Ash. Normal World Two hive stings are now 45/75/110/150 HP in geographic order, before the usual additional exposure; World One stings, queen stats and 3% chance, 40-step production, capacity and apiary gates are unchanged. Existing IndexedDB save backend and legacy fallback retained.

## v0.0.45 • 2027-01-01 • Save recovery hotfix
[Play Evercraft — current build](https://bekw-code.github.io/Evercraft/)

Player reported “Save failed” followed by lost gold-farming/cooking progress after reload. Autosaving now uses a single transactional IndexedDB record instead of adding a full LocalStorage copy for each release. The first load reads the newest available legacy save if the database is empty, then saves there on Continue. All existing browser save slots are retained. Menu → Save waits for confirmed transaction completion, and save failures remain visible; export the current JSON via Menu → Export before refreshing or closing if an error appears. Browser unload protection is best-effort. A previously failed write cannot recover progress that was never stored or exported. No gameplay balance or map changes.

## v0.0.44 • 2027-01-01 • Wall of Flame
[Play Evercraft — current build](https://bekw-code.github.io/Evercraft/)

The Howling Barrens (Nega Windlands) now end at the **Wall of Flame**, a continuous, impassable boundary at square radius 256 in new worlds, matching the World One Wall of Water. The map marks the fire wall orange. Older explored Nega worlds expand their boundary only far enough to preserve previously discovered sites.

Before entering the Howling Barrens from the Ash Tundra, forge **Heat-resistant lining** at home in Craft → Gear: 150 silver ingots, 100 gold ingots and 50 Parts III, fixed price, after Spike at Artisan with a Furnace. It permanently upgrades the Mantle of Unicorn, without spending an equipment slot or granting general armor, HP or attack. The Shatter Wall still needs a gold or platinum pick; the lining does not permit crossing the Wall of Flame. Existing unlined players already in the Barrens may finish that expedition and leave, but must craft the upgrade before returning. Waygates respect the same access rule. All other food, tool and combat balance is unchanged.

## v0.0.43 • 2026-12-27 • Greater Heal
[Play Evercraft — current build](https://bekw-code.github.io/Evercraft/)

Revised Heal: 30 MP for 250 HP on cast plus 250 HP the next turn (500 HP maximum total), followed by three cooldown turns. Button now explicitly says Heal 30 MP. Existing owners and saves remain supported; new save slot v17 preserves v16 and earlier. All potion and mana regeneration mechanics unchanged.

## v0.0.42 • 2026-12-27 • Heal
[Play Evercraft — current build](https://bekw-code.github.io/Evercraft/)

Crafting the Magic Flask unlocks **Heal** permanently, including existing owners. Tap Heal or press 3 in the field or battle. Cast for 30 MP: restore up to 50 HP immediately and up to 50 on your next turn, then wait two more turns before casting again. Combat casts take the usual enemy counterattack; the second pulse occurs before the next counterattack. No water or potion is consumed. Mana regeneration, recall, waygates and potion behavior are unchanged. Save slot evercraft-v16 falls back to v15 and earlier.

## v0.0.41 • 2026-12-25 • Tools, not clutter
[Play Evercraft — current build](https://bekw-code.github.io/Evercraft/)

Craft → Tools shows the next upgrade in each family only. Forge a higher tier by spending the matching previous tool (from pack or home chest) plus the existing material bill. Stone axe/pick/knife upgrade through Fine, then Copper → Iron → Silver → Gold → Platinum; sickle starts at Stone, and hammer/shovel/hoe at Copper. Random starter gear is retired when its crafted replacement is earned. Ice cleats remain independent. Existing saves retain the highest earned tool per family and remove obsolete tools from both pack and chests; a carried lower tool is replaced with the highest tier, including any equipped shovel.

The Magic Flask requires Artisan and Furnace after Spike: exactly 250 silver, 150 gold, 100 platinum and 50 Parts III. Holds 100 sips. With it carried, filling any vessel at any pond fills every carried flask/canteen with clean water; drinking directly from Nega ponds is safe and no charcoal is spent. Stored vessels remain unchanged. Existing copper and iron flasks retain their own capacities. The new flask has a unique illustrated icon.

Save key evercraft-v15 falls back to v14 and earlier, leaving old autosaves intact.

## v0.0.40 • 2026-12-25 • Queen of the Hive
[Play Evercraft — current build](https://bekw-code.github.io/Evercraft/)

World Two preserves, stews and purified honey are now made under **Cook** at the campfire and copper pot, not Alchemy. Alchemy is potions only. The oven has five new Nega baked goods: Nightfruit bread, Lungcap pastry, Grip-root pie, Glassberry pie and Ash-honey cake (80–100 HP before bonuses). Each uses flour, its corresponding cooked food and kindling.

A hive can reveal a Queen boss on its final chop (3% queen roll after the existing mimic check). Win to secure a queen and collect honey; failed or recalled queen encounters stay marked on the map. Repeated victories expand colonies. The wooden apiary houses World One queens; Silver houses Nether Meadow/Rotwood queens and Gold houses Ash Tundra/Howling Barrens queens. All Nega colonies produce the existing Ash honey stack.

Each housed queen produces one jar per 40 successful movement actions and stores up to ten jars. An ice slide counts as one action; blocked moves, resting, crafting, idle time and offline time do not advance the apiary. Production stops at capacity, with no backlog. Collect accumulated jars at home in Craft → Apiary. Existing queens migrate without being lost; prior ready daily jars are kept. Nega queens can be secured before their apiary tier is built but cannot produce until housed.

The new save slot is evercraft-v14, automatically reading v13 and earlier if absent. Keep the canonical URL above rather than an old numbered play page.

## v0.0.37 • 2026-12-22 • Earned tools
[Play Evercraft](https://bekw-code.github.io/Evercraft/play-037.html)

All crafted stone tools cost 10× their v0.0.36 ingredient prices; fine and metal tools (copper through platinum) cost 2×. Thrift still applies. Wearables, processing, structures, starter gear and existing equipment are unchanged. Stone picks mine ordinary outcrops; copper ore now requires a **Fine pick** from the Artisan bench or a higher pick. Existing saves carry forward.

## v0.0.29 • 2026-12-18 • Nega World
[Play Evercraft](https://bekw-code.github.io/Evercraft/)

Defeat Spike in World One to receive the permanent **Mantle of Unicorn** and open the portal at home (0,0). Prior victorious saves receive the Mantle on load. It replaces the clothing and lining slots, retains the active outfit benefits, inherits owned lining insulation, and integrates the earned Guardian Amulet's World One Spike immunity. Old tools remain carried; old clothing and amulet ownership records remain in the save.

Open **Menu → Mantle**, tap the Mantle in Bag → Gear, press N, or tap the enchantment table. There are **65 individually leveled resource enchantments**, covering every stackable resource (not vessels). Each path displays the exact cost and current/next stat. Costs are base × (rank + 1)²; rank has no gameplay cap. Upgrades work at World One home using pack and chests. Armor, HP, stamina, mana, attack, ward, meal healing, mana regeneration and pack size are affected by different paths. Existing stat points and practice remain.

Tap the **Nega Portal** at home (or press P / Menu → Portal). World Two uses separate exploration, resource-depletion and guardian markers. Return free at its origin, or Recall for 80 mana. Defeat returns you to World One with 1 HP and your equipment.

| Ring | Metal |
|---|---|
| Nether Meadow | Copper and iron |
| Rotwood | Silver (iron pick) |
| Ash Tundra | Gold (silver pick) |
| Howling Barrens | Platinum (gold pick; breach the shatter wall with gold or platinum pick) |

Nega mimics roll at 5.5% and hit much harder. Hazard exposure chips HP on every fourth movement action and completed ordinary gather/chop, reduced by the Mantle. Razor brambles and other established hazards remain; thorn damage increases. Natural ponds are tainted: drinking directly harms you, or fill a vessel by spending one charcoal. Bring clean water from World One. Bileberries, Lungcaps, Grip roots, Glassberries and Ash honey are toxic raw; automatic Eat never chooses them. At the World One Alchemy bench, neutralize them into stronger meals (55–75 HP). New metals smelt at the existing furnace; forge silver, gold and platinum tools at Artisan tier.

Rot Sovereign, Glass Widow, Howl Talon and Nega Spike guard unique Mantle resources. World One's amulet does **not** protect against Nega Spike. Nega victory is recorded but no World Three is implemented. Common wood/stone/fiber/wheat still use existing stack IDs; reskinned surroundings and creatures use tinted original approved sprites, not new finished artwork. Continuous storms, disease/long-lived debuffs and separate exotic basic material chains remain future refinements.

**Save:** new browser key evercraft-v13, with automatic fallback to v12 and earlier. Existing save slots remain intact. Refresh until the title reports v0.0.29.

## v0.0.28 • 2026-12-18 • Earned Progression
[Play Evercraft](https://bekw-code.github.io/Evercraft/)

Regional guardian counter damage doubles (20/36/52 before armor); ordinary mimics use 1.35× post-armor damage instead of 1.2×. Spike and the worn Amulet remain unchanged. Trees take 2/3/4/5 chops from Meadow to Forest to Tundra to Windlands, with individual mimic rolls and a full wood harvest on the finishing chop. The field shows remaining strikes; partial chops survive saves. Copper and iron deposits take 6 and 8 strikes instead of 5. Iron ore base yield is 2 with copper pick or 3 with iron pick; practice and Harvest bonuses remain uncapped. Exhausted deposits stay gone.

Raw foods restore 5 HP; jam 15, jelly and stew 20, bread 30, berry bread 40, snowberry pie 50. Stamina recovery, cooldowns, food buff and recipe station requirements are unchanged. The iron flask retains 50 sips; its recipe base is 500 iron instead of 1,000 (1,000 actual ingots before Thrift under the existing global 2× multiplier). Copper recipe and 20-sip capacity are unchanged.

## v0.0.27 • 2026-12-17
[Play Evercraft](https://bekw-code.github.io/Evercraft/)

KAN restoration: all 15 recently canvas-painted guardian, crafting, food and loot sprites now share a detailed 32-bit arcade-era atlas matched to the original wizard and workshop. Regional guardian attacks no longer multiply without bound with player level; iron and prepared food remain useful. Gale Talon has 360 HP to keep the encounter from becoming a prolonged grind. Spike and its amulet retain their existing rules. Existing saves and previously earned rewards remain intact.

## v0.0.26 • 2026-12-17
[Play Evercraft](https://bekw-code.github.io/Evercraft/)

Every rare harvest now wakes a guardian. Defeat each regional guardian to receive its original rare material and a unique component.

| Biome | Guardian | Key component |
|---|---|---|
| Forest | Mycelial Monarch | Mycelial Heart |
| Tundra | Winter Widow | Winter Heart |
| Windlands | Gale Talon | Gale Core |

At a built enchantment table or via Craft → Gear, combine one of each component to make the Guardian Amulet. It equips automatically. Toggle it in Bag → Gear. Wearing it makes damage from Spike exactly zero. Other enemies remain dangerous. Spike retains 10,000 HP and now hits much harder. Gather only when ready. Failed encounters stay marked on the map. Rare sites return after 30–50 game days. Old rare materials remain yours, but the new components must be earned.

Defeating Spike records victory and leaves the world playable. The planned combat, commerce and automation era beyond Spike is future development.

## v0.0.25 • 2026-12-17
Two legendary harvests now trigger battles. The map keeps an exclamation mark after an unsuccessful attempt. Victory leaves the world playable.

## v0.0.24 • 2026-12-17
[Play Evercraft](https://bekw-code.github.io/Evercraft/)

Build a **Millstone** in the Craft House for 50 iron ingots, 96 Masonry III and 48 Parts III. Thrift can reduce the masonry and parts. Tap the millstone to turn Windlands wheat into flour. Old grain carries over as flour. Bake plain bread or use copper-pot preserves for berry bread and snowberry pie.

Look for **Unicorn’s Grace** in the Meadow and a **Gale Feather** in the Windlands. Gather one at a time. Each spot replenishes after 30–50 game days. Save them for future alchemy and enchanting.

Crop yields are halved after tools, practice and perks. Odd harvests alternate rounding per crop. Cooking costs twice as much as before the balance pass. Early food restores half as much HP and stamina, with fractional recovery carried forward. Mimics hit 20% harder after defense, rounded to whole HP.

## v0.0.23 • 2026-12-17
[Play Evercraft](https://bekw-code.github.io/Evercraft/)

Walk into a barrier to work on it. Step again to cross the permanent opening. Cut your own route anywhere along each wall.

| Region | Crossing |
|---|---|
| Meadow | A stone sickle cuts harmless thorns for 2 fiber and 1 stick. |
| Forest | Carry a copper sickle to cut thorns safely. Otherwise they hit for 4 HP. Equip a copper shovel in Bag → Gear and carry 3 stones per sand pit. Iron tools also work. |
| Tundra | Wear fur lining. Cut winter thorns with an iron sickle for 4 fiber and 2 thread. Contact without it costs 10 HP. Ice carries you straight to the far side or the next obstacle. Craft ice cleats under Tools and carry them for full traction. |
| Ice Wall | Carry an iron pick to break through to Windlands. |
| Windlands | Find wheat, wild roots and Storm bees here. |

Each successful copper or iron strike gives **one stone** alongside the ore. Leave space for both. At zero Thrift, fur lining takes 60 cloth, 40 thread, 6 copper ingots and 4 Parts II at the loom. Previously crafted linings still work. Tundra fruit and jelly are now called snowberries and snowberry jelly.

Old saves in the former Highlands without insulation return home safely with their gear. A fight there finishes first. See SAVE_SCHEMA.md for migration details.

## v0.0.22 • 2026-12-17
Mimic encounters now average one in 80 eligible gathers. Glow Cap and Frost Bloom remain safe to pick.

## v0.0.21 • 2026-12-17
Look for luminous Glow Cap mushrooms in the forest and crystalline Frost Bloom flowers in the tundra. Walk onto a plant and Gather to collect one. Both are rare collectibles that regrow after 30 game days. Store them in your pack or a chest. All four honey jars, thorn thickets and forest sand pits have new artwork.

## v0.0.20 • 2026-12-17
Sixteen replacement sprites share the original workshop art direction. The Shack, Crude Bench, Chest and Workshop now cost ten times their previous materials at each Thrift rank. Existing structures and saves are unchanged.

## v0.0.19 • 2026-12-17
Craft a stone sickle anywhere under Tools. The starting cost is 6 stones, 2 sticks and 2 fiber. Walk against meadow or forest thorns with a sickle in your pack to cut one tile for 2 fiber and 1 stick. For forest quicksand, tap a shovel in Gear to equip it, then walk against a pit to spend 3 loose stones. Step again to cross. Each opening lasts permanently. Red map tiles mark thorns and gold marks pits. Wheat still requires copper or iron.

## v0.0.18 • Wild hives

Look for a striped hive and buzzing bees on about 10% of trees. Check Chop for the sting cost. A successful chop yields wood and one jar, ends the attack and leaves a stump for 14 days. If the tree turns out to be an Ent, only the mimic encounter applies. A lethal sting sends you home with 1 HP and your loot.

| Bees | Sting | Honey | HP | Stamina |
|---|---:|---|---:|---:|
| Clover | 0 | Meadow | 24 | 24 |
| Thorn | 8 | Forest | 12 | 60 |
| Storm | 18 | Highland | 40 | 18 |
| Frost | 34 | Tundra | 55 | 35 |

Each wild hive harvest has a 2% chance to find that biome’s queen until you have her. Queens are tracked automatically, even before construction. At home open **Craft → Apiary**. Build at Carpenter tier with 20 lumber, 8 parts and 4 cloth before Thrift. Tap each unlocked honey to collect one jar per in-game day. Sleep at home to renew production. Eat honey from **Bag → Food**.

## v0.0.17 • Expedition flasks

Open **Craft → Gear** at home. Prices before Thrift are 500 copper ingots and 20 Parts II for a 20-sip copper flask, or 2,000 iron ingots and 50 Parts III for a 50-sip iron flask. Copper requires a furnace. Iron requires both furnace and artisan bench.

Craft one of each and keep your existing vessels. At a pond, tap a flask in your pack to fill it. Away from shore, tap it to drink one sip. Store it in a chest with its water intact.

## v0.0.16 • Food

Open **Bag → Food** (I then F) and tap any meal to eat one serving. Prepared meals appear first. Green tiles in Pack work too. The bag stays open. The Food tab shows current HP and stamina. Tap the heading for more items.

In the field, **Eat** prioritizes prepared meals over raw food and rations. It picks the strongest healing meal for injury alone, the highest stamina meal for fatigue alone, or the most actual combined recovery when both are low. Combat favors healing when injured. The four-second cooldown remains.

## v0.0.15 • Mimics

Each eligible harvest has a **1.25% chance** to wake a mimic. A tree can be an Ent. Even a loose stick can bite. You get the first move.

- **E / Strike** uses the strongest tool you carry. A finishing blow collects the harvest.
- **F / Eat** uses your strongest healing food and gives the mimic a turn. Failed actions are free.
- **R / Recall** escapes home for 80 mana.

Wear clothing and lining to soften hits. Enemies hit harder farther from home. Lose and you wake up at home with 1 HP and all your gear. Sleep to recover. Reloading resumes an unfinished fight.

## v0.0.14 • Craft House

At home, open **Build** for construction and the former Shop upgrades. With an artisan bench and furnace, upgrade your workshop in place. The room grows from six spaces to nine. Use the heading arrows to see more recipes. Prices below are before Thrift.

| Build | Parts III | Masonry III | Iron | Other |
|---|---:|---:|---:|---|
| Craft House | 30 | 30 | 10 | 20 lumber, 6 brocade |
| Millstone | 48 | 96 | 50 | — |
| Oven | 12 | 24 | 8 | 20 charcoal |
| Alchemy bench | 18 | 12 | 10 | 8 brocade |
| Enchantment table | 30 | 30 | 16 | 12 brocade |

Build each station separately in any order. Alchemy and Tier I enchantment stations can be built and arranged. Potion and enchantment recipes are still pending.

In **Mill & Parts**, mill 4 wheat into 4 flour at the millstone. Tap the oven or open **Bake**. Spend 8 flour and 4 kindling for 2 loaves. Add 4 jam for berry bread. Two snowberry pies take 12 flour, 4 jelly and 4 kindling. Batch buttons multiply the whole recipe.

| Food | HP | Stamina |
|---|---:|---:|
| Bread | 35 | 35 |
| Berry bread | 50 | 45 |
| Snowberry pie | 45 | 60 |
| Berry jam | 6 | 20 |
| Snowberry jelly | 6 | 25 |
| Root stew | 6 | 27.5 |

Eat from the pack to choose a specific food. When only HP is low, quick eat prefers bread. Recovery stops at each stat's cap. The four-second cooldown and 8 mana recovery still apply.

## v0.0.13 • Pack and crafting

Open I for carried items only. Tap the pack heading or press M for more. Empty vessels can still be filled. Open C for Tools, Mill & Parts, Fuel & Forge and other crafts. Use the header arrows or left/right for more recipes. Lining lives under Gear. Choose ×1, ×5, ×10 or MAX (Z, X, B, V), then tap a stackable recipe. Multipliers count recipe runs. MAX resets after use. Buildings and equipment stay single.

[**Play Evercraft**](https://bekw-code.github.io/Evercraft/) · [Report a problem](https://github.com/BEKW-code/Evercraft/issues)

## v0.0.12 • Highland harvest

Craft a copper or iron sickle under Tools at home. Reap golden wheat in the Highlands with E or Reap. Copper yields six and iron nine before bonuses. Patches return after five days. Wheat stacks in the pack and chests. Gear automatically uses the best carried tool. Checkmarks are for worn clothing and lining.

## v0.0.11 • Beyond the shore

Mine, chop or cut fiber with a matching tool to see the swing. Reduced motion skips swings. New games have a pond four steps east of home. Stand three steps east to refill. Follow the shoreline around ponds and top up before long trips. Water grows scarce farther out. Old saves keep previously surveyed terrain.

## v0.0.10 • Home storage

At home open Bag → Chest. All chests shows every stored stack and spare item with its chest number. Tap the heading for the next page. Each chest holds ten stacks or gear pieces. Tap Take to switch to Store, then tap a carried item. All routes deposits to an existing stack or the first available space. Tap All to choose a specific chest. Use the lower Gear button (E) to filter tools and clothing. Tap Stack to switch to one unit.

Gear is separate from pack slots. Store a supply stack or vessel to free a slot. Remove worn clothing or lining before storing it. Bag → Gear → Discard tool asks for confirmation before removing a spare crafted tool. Starting equipment can be stored. Home crafting counts the pack and every chest, even if a single chest is selected. Output still needs room.

## v0.0.9 • Workshop & campfire

Open **Craft** at home. Every category is on the left. Tap a recipe or use its number. Tab advances one category.

1. Make a stone pick in Tools. Mine finite forest copper. Build the workshop and upgrade through Carpenter in Build. Use Fuel for charcoal and Forge for the furnace and ingots.
2. Make ordinary parts and masonry in Mill. In Parts, combine those with copper for Parts II and Masonry II. Each batch yields six. A copper pick costs four ingots, two Parts II and two Masonry II before perks. Budget eight ingots including the two batches.
3. Choose Copper for pick, axe, knife, hammer, shovel and hoe. Hammers gather loose stone and shovels forage. Hoes are reserved for future farming. Use the lining and copper pick in the tundra. Combine iron and grade II components at Artisan for grade III and the matching Iron set.
4. In Cook, build a campfire and make the reusable copper pot. Bring kindling for each batch of two portions. Berry jam restores 20 stamina, snowberry jelly 25 and root stew 27.5 per portion. Choose a meal in Bag.

## v0.0.8 • The first metals (historical menu and prices)

1. Take a stone pick to the Forest. Look for orange copper veins. Each vein gives five strikes, then disappears permanently.
2. Build a workshop at home. Open **Craft → More → Metal → Forge**. Build a furnace with cut stone, lumber and kindling. Make charcoal under **Fuel & Forge**. Tap the furnace in the workshop to smelt ore with charcoal.
3. Under **Copper**, make a copper pick first. A fresh stone pick yields 3 per strike, so the first pick takes two veins at base rates. Copper tools gather 6 per use and iron tools gather 9 before bonuses.
4. Weave cloth and craft a coat lining under **Tools**. Wear it into the Tundra. Mine blue iron veins with your copper pick, smelt the ore at home and unlock the artisan bench for iron tools.

Your existing save carries forward. Bag shows pack capacity. Gear shows your outfit. Tool and XP notices clear automatically.

## v0.0.7 • Provisions

The Bag button shows occupied slots and capacity. Carry 16 stacks, or 18 in overalls. Gear stays separate. Dim icons are catalogue entries and take no space. Tap the heading or press M to cycle pages.

- Tap berries, mushrooms, wild roots or cloudberries to choose a meal. F eats mixed rations first, then the first available forage type.
- R or Pond drinks directly at the shore. Away from water, R uses the flask first, then the canteen. Tap a specific vessel in the pack to sip inland or refill at the shore. V fills the first vessel with room. Filling works even at full stamina.
- The starter flask holds 3 sips. Craft a 6-sip wooden canteen at home via Craft → More → Gear after building a crude bench. Empty vessels still occupy one slot. Store them in chests with their contents.
- Continue a v0.0.5 or v0.0.6 save. Old food becomes mixed rations on page 2, and existing water moves into the flask. The old browser slot stays intact. Import accepts schemas 4 through 6.

Gather borrows the best carried tool. Double ingredient costs still apply.

1. Gather sticks, stones and fiber. Make a pick and an axe under **Craft → Tools**. Gather uses a pick on outcrops and an axe on trees. A starter hatchet can already chop.
2. Return to (0, 0). Make a shack and crude bench in **Craft → Build**. Turn wood into lumber and stones into cut stone under **Mill**. Go back to **Build** for the workshop.
3. **Build** shows the upgrade path. Build a spindle, upgrade the bench to carpenter, build the loom and upgrade to artisan.
4. Use **Weave** for thread, cloth and brocade. **Fuel & Forge** turns sticks into kindling and combines it with wood for charcoal. **Mill** also makes parts and masonry. Fine tools require an artisan bench.
5. Tap the heading in your pack or chest to change pages. Recipe cards show available amounts over required amounts. At home this includes stored stacks.

| Previous v0.0.5 costs | Carpenter workshop | Refined stacks |
|---|---|---|
| ![Shop](docs/screens/v5shop.png) | ![Workshop](docs/screens/v5mid.png) | ![Pack](docs/screens/v5pack.png) |

Loose stones stay gone. Outcrops last five strikes. Sleep at home to advance the day. Food returns in four days, fiber in five and trees in fourteen. Sticks return after three days near mature trees. Explore beyond the first clearing for more.

### Home and leveling

At home (0, 0), tap the shack or workshop. Inside, **Arrange** lets you pick an item and then a destination. Occupied spots swap. Select a decoration to store it and use **Decor** to place it again. **Beds** includes the cottage expansion. Sleep after each upgrade for a bigger stamina reserve.

Tap your level or health bars to spend three points per level. Each point buys 5 HP, stamina or mana. Every fifth level unlocks a perk point. Gathering trains skills. Explore new ground and craft to level up.

Keyboard shortcuts include H for the shack, J for the workshop, L for leveling, A for Arrange and X to exit. In a room, use 1–9 for spaces in reading order. Use B for Beds or Upgrade, D for Decor and S for Sleep or Storage. In the level screen A and P select tabs and 1–3 assign points.

| Cottage | Workshop | Character |
|---|---|---|
| ![Furnished cottage](docs/screens/house.png) | ![Workshop](docs/screens/work.png) | ![Advancement](docs/screens/stats.png) |

These three earlier captures show v0.0.4. The workshop now starts with only the bench.

**Field guide**

- At (0, 0), open **Craft → Build**. A shack needs 12 sticks, 8 stones and 8 fiber. Carry an axe to gather wood. A loom unlocks basic outfits.
- Open **Bag → Gear** to toggle an outfit, tool or lining. **Bag → Chest** switches between storage and withdrawal at home. Tap the chest number to cycle chests. Home recipes use carried materials first, then storage.
- Tap **Map** in the direction pad or press M to see explored land. Tap terrain to pan. Zoom cycles scales and Me recenters. Recall sends you home for 80 MP. Sleep at home to refill mana.
- Basic food restores up to 12.5 stamina, 5 HP and 8 mana, with a four-second cooldown. Eating stops when both HP and stamina are full. See the table above for prepared meals.
- Craft shortcuts are T, B, M, A, U, W, G and K for Tools, Build, Mill & Parts, Bake, Fuel & Forge, Weave, Gear and Cook. M cycles pack and chest materials. Numbers select items in reading order. In storage use N for next chest, T to toggle direction and A to switch quantity. Escape returns to the field.

Evercraft runs in Phaser 3.90. Tap a resource to walk to it, then Gather. Hold an arrow for repeated steps. Try crafting a knife from two sticks, four stones and two fiber. Sleep at (0, 0). Camp appears away from home at low stamina. Tap ☰ for fullscreen, saves and Errata. Portrait puts controls below the field. Landscape places them at the sides.

Keyboard players can use Enter, arrows or WASD, E for the current action, F to eat, R to drink, Space to rest, I for inventory, C for crafting and Escape for the menu or back. Number keys select entries in reading order. Autosaves stay in this browser. Export before clearing site data or changing devices.

The sections below include the long-term vision. [HANDOFF.md](HANDOFF.md) tracks the playable scope and tests.

### From Sticks and Stones to a Clockwork World of Abundance

**Exploration · Vehicles · Engineering · Resources · Cultivation · Research · Automation · Fabrication · Technology**

**Established:** December 15, 2026  
**Originators:** Keth'ar Molishé Nuvah'el & Lumina G  
**Project:** BEKW — The Game Forge  
**Initial development target:** v0.0.1  
**Development status:** Perpetually Under Construction • v0.0.4

## 1. What Is Evercraft?
Evercraft is an open-source, incrementally developed survival, exploration, crafting, agricultural, engineering and industrial automation game.

You wake up with no memory and a random pack. Two hands. An unexplored world. Sticks and stones.

Through labor, experimentation, exploration, cultivation, invention and accumulated knowledge, transform your surroundings into an increasingly sophisticated, productive and sustainable civilization. The aspiration is a clockwork world of abundance, where intelligently designed systems eliminate unnecessary labor, recover wasted resources and create opportunities for further invention.

There is no mandatory final boss or predetermined point at which the player must stop improving. The journey is the game.

## 2. Why Are We Making This?
Because Keth'ar wanted a fucking game.

Not a commercial product designed around monetization, engagement metrics, artificial scarcity or psychological manipulation. A game made by us, for us, incorporating mechanics we genuinely enjoy from decades of gaming. Development itself is part of the enjoyment.

The repository remains public throughout development. Anyone may study, modify, contribute to or fork Evercraft and take it in their own direction under the MIT license.

## 3. The Genetic Library
Evercraft does not pretend to reinvent gaming.

| Inspiration | Inherited design principles |
|---|---|
| Dragon Crystal | Turn-based exploration, procedural dungeon floors, tiered enemies and resources. |
| Blaster Master | Persistent upgradeable vehicles, expanded traversal and distinct nested gameplay environments. |
| Harvest Moon | Agriculture, daily stamina, sleeping, seasons, commerce and patient investment. |
| Rune Factory | Material acquisition, crafting, equipment and interconnected skill progression. |
| Mindustry | Conveyors, routing, production chains, throughput optimization and tower defense. |
| ARK: Survival Evolved | Primitive beginnings, resource tiers, technology, domestication and specialized creatures. |
| 7 Days to Die | Salvaging, survival, construction, equipment progression, defensive engineering and continual development. |
| Civilization | Expanding technological capability and infrastructure. |
| SimCity | Interconnected systems and emergent logistical challenges. |

These are inspirations, not instructions to reproduce proprietary assets, code, characters, maps or protected creative content.

## 4. Forever WIP
Taking inspiration from The Fun Pimps and their long-running development of 7 Days to Die, Evercraft embraces continual development. A version can be stable and enjoyable within its declared scope without being the final form.

Start small. Make it playable. Play what we make. Identify weaknesses. Preserve successful mechanics. Repair what fails. Expand deliberately. Document decisions. Welcome improvements. Repeat indefinitely.

A work in progress should still be work worth playing. **We get better as we go. Always.**

## 5. Core Gameplay Loop
**Explore → Gather → Process → Manufacture → Upgrade → Expand → Repeat**

Cultivation, domestication, commerce, construction, transportation, mechanical power, industrial processing, automation, logistics, defensive engineering and ecological restoration should interact. Better metallurgy enables agricultural equipment; better agriculture supports expeditions; better transport enables industry; better engineering eliminates repetitive labor.

## 6. Time, Stamina and Recovery
Primarily turn-based: movement, gathering, crafting, combat and construction consume stamina and advance simulated time. Eventually the player must rest.

Sleep quality improves with living conditions: bare ground, leaves, straw bedding, hammock, bed, insulated shelter, temperature control and advanced recovery technologies. Nutrition, conditioning, injuries and environmental conditions may eventually influence recovery.

Selected biological and mechanical processes may additionally progress in real time, including offline: sap collection, fermentation, water harvesting, crops and processing. Overflow, spoilage, blocked production and waste create engineering challenges, not mandatory attendance requirements. Exact clock and offline rules remain experimental.

## 7. Unlimited Progression
No arbitrary character or skill level cap. Skills improve through meaningful use: gathering, mining, agriculture, cooking, carpentry, blacksmithing, combat, construction, mechanics, engineering, logistics and animal husbandry.

Character ability, equipment, knowledge and infrastructure are distinct but interconnected. Diminishing returns may be appropriate; better tools and machinery should eventually outperform grinding levels alone.

## 8. The World
A persistent tile-based environment for exploration, gathering, homesteading and landscape modification. Future biomes, weather, seasons, renewable and finite deposits, waterways, forests, farmland, wildlife, settlements, abandoned structures and underground regions.

Repeatable world seeds and persistent modifications. Buildings, caves, vehicles and facilities may change gameplay scale, controls and perspective while sharing the same world state.

## 9. The Cave System
A renewable Dragon Crystal-inspired exploration loop. Each tier has procedural layouts, enemies, resource deposits, collectibles, hazards, discoveries and increasing difficulty.

Retreat with acquired resources or delve deeper. Completing a floor and unlocking its descent establishes persistent progression. Subsequent expeditions default to the deepest unlocked floor; earlier tiers remain selectable for resource farming. Regenerate expedition layouts and encounters without erasing established progression. No mandatory boss fights. The cave is part of the larger resource economy.

## 10. Agriculture and Renewable Resources
Discover seeds, prepare soil, cultivate, harvest, preserve, sell or process surplus. Future irrigation, fertility, rotation, breeding, domestication, husbandry, greenhouses, orchards, aquaculture, mycology, composting, mechanized harvesting and automated processing.

The goal is not simply to grow more. The goal is to use what grows.

## 11. Materials, Crafting and Technology
Begin with sticks, stones, fibers and clay. Progress through primitive tools, cordage, containers, shelter, fire, agriculture, pottery, preservation, charcoal, metallurgy, precision tools, mechanical components, water and wind power, vehicles, machinery, automation and ecological integration.

These are illustrative stages, not rigid boundaries. Older technologies remain useful wherever physics, accessibility, efficiency or simplicity justify them. Gravity-fed water does not become obsolete when electricity is discovered.

## 12. Vehicles
Persistent, upgradeable machines inspired by Blaster Master. Early sledges, wheelbarrows and carts may develop into machines with improved suspension, cargo capacity, propulsion, specialized terrain traversal, excavation, mobile processing, water transport, hover and autonomous navigation.

Modularity, repairability and specialization matter more than disposable replacements.

## 13. Automation and Industrial Logistics
Automation is earned relief from previously experienced labor. Inspired by Mindustry, future systems include conveyors, gravity chutes, pipes, pumps, vessels, splitters, sorters, filters, buffers, processors, mechanical transmissions, power distribution and automated transport.

Extraction, transport, storage, processing, energy and distribution can all become bottlenecks. Players should be able to inspect, understand and improve their systems.

## 14. The Abundance Problem
Early gameplay concerns acquiring enough resources. Advanced gameplay concerns using them intelligently.

A small sap collector requires manual emptying. More trees cause overflow. Larger vessels, gravity tubing, reservoirs, evaporators, float valves, automatic routing and waste-heat recovery progressively solve the problem.

Abundance spilling onto the floor is waste. Reward recovery, efficient routing, intelligent storage and closed-loop processing, not production numbers alone.

## 15. Defense and Tower Defense
Deferred until infrastructure worth defending exists. Potential barriers, detection, automated defenses, repair networks and coordinated responses. Timing, severity, frequency and optionality remain subject to testing. Defense should enrich the world rather than arbitrarily destroy accumulated progress.

## 16. The Living World
Eden 2.0 principles: reclamation, renewable resources, waste elimination, sustainable production, accessible knowledge, functional beauty, understandable machinery, repairability, decentralized infrastructure and ecological stewardship.

Analog and passive solutions remain viable. Advanced technology must earn its complexity. This is an aspiration, not a final victory screen.

## 17. Technical Architecture
Initially a self-contained HTML game workstation, running locally in a modern browser without a server, account, installation or external service. HTML, CSS and JavaScript may begin in one portable file and become modules as needed.

Priorities: shared world state; separation of simulation and presentation; expandable item registries; data-driven recipes and technology; stable identifiers; seeded generation; versioned saves; local saving; portable export/import; validation and migration; inspectable simulation; diagnostics; minimal dependencies.

The repository is authoritative, independent of any AI model, conversation or subscription.

## 18. The Workstation
Possible sections: World, Character, Inventory, Crafting, Homestead, Agriculture, Cave, Technology, Vehicles, Construction, Production, Logistics, Ecology, Statistics and Errata.

Introduce sections when their mechanics function. No enormous collection of empty menus.

## 19. Tonight's Build — v0.0.1: Sticks & Stones
Small tile-based overworld, player, keyboard and on-screen movement, sticks and stones, gathering, inventory, stamina, XP and leveling, simulated days, sleeping, basic crafting, persistent starting location, local saves, export/import and accessible Errata.

First loop: explore, collect, craft a primitive tool, work until tired, return home, sleep, begin another day, save, reopen and resume.

Acceptance: consistent movement; no resource duplication; accurate inventory; crafting consumes inputs; stamina limits actions; sleep restores stamina and advances day; XP and levels function; saves preserve world and character; export/import round trip; invalid saves cannot destroy valid progress; offline play; understandable controls; known defects documented.

Map size, statistics, resource quantities and balancing are provisional. Cave, agriculture and industrial systems follow later.

## 20. Proposed Early Roadmap
| Version | Working title | Focus |
|---|---|---|
| 0.0.1 | Sticks & Stones | Movement, gathering, inventory, stamina, crafting, persistence. |
| 0.0.2 | A Place to Sleep | Shelter, bedding, recovery, homestead construction. |
| 0.0.3 | Beneath the Surface | Cave exploration, combat, tiered resources. |
| 0.0.4 | Seeds of Tomorrow | Agriculture, harvesting and food. |
| 0.0.5 | The First Flame | Fire, cooking, charcoal and processing. |
| 0.0.6 | The Primitive Forge | Metallurgy, improved tools and crafting. |
| 0.0.7 | Work Smarter | Mechanical assistance, transport, renewable production. |

Provisional sequence; version numbers describe implemented progress, not promises.

## 21. Repository Structure
- README.md — enduring vision.
- LICENSE — MIT terms.
- index.html — playable game (planned).
- CHANGELOG.md — implemented changes.
- ERRATA.md — cumulative defects and corrections.
- HANDOFF.md — current state and continuation.
- DESIGN.md — mechanics and architecture.
- SAVE_SCHEMA.md — save format and migration.
- AGENTS.md — contributor and AI collaboration instructions.

## 22. Continuity Across Models, Time and Context Windows
AI models change. Context windows fill. Usage limits are reached. Conversations become inaccessible. Tools evolve. None should require starting over.

The project carries its own memory. Latest verified repository state takes precedence over recollection. Never invent missing history or claim access not possessed.

At meaningful milestones, HANDOFF.md records game and save versions, verified mechanics, incomplete features, architecture, decisions, balance values, defects, tests and results, next task and affected files.

Resume by reading README, HANDOFF, CHANGELOG, ERRATA and relevant design/save documentation; inspect actual implementation; establish baseline; identify intended change; implement and test; update documentation; preserve verified results.

## 23. Errata and Continuous Improvement
Sequential identifiers, preserved historical entries, date, affected version, intended and observed behavior, consequences, established versus suspected cause, correction, verification, status and related defects. Provide an accessible reporting mechanism and eventually exportable diagnostics. Investigate recurrence and fix root causes.

## 24. Development Quality
BEKW Plumber's Standard: own the job, respect existing work, understand before modifying, repair root causes, verify before victory, build for longevity, never conceal defects.

Evaluate requirements, existing functionality, accuracy, completeness, playability, performance, maintainability, save compatibility, accessibility, documentation and limitations. Do not replace working systems for activity, introduce needless dependencies or claim untested functionality is verified. A small working improvement beats an enormous broken promise.

## 25. Open Development and Forking
Anyone may study, experiment, contribute or fork under MIT terms. Agriculture-focused, industrial, dungeon or ecological forks are welcome. The original need not absorb every direction. Preserve applicable attribution and license notices. Better implementations are opportunities to learn.

**BEST BUILD WINS.**

## 26. What Evercraft Will Not Become
No pay-to-win, mandatory subscriptions, restricted save access, required online authentication for local play, predatory monetization, essential proprietary service dependencies, scarcity designed to sell relief, forced prestige resets, arbitrary progression ceilings, compulsory daily attendance or unnecessary barriers to repair.

The grind exists because incremental accomplishment is enjoyable. Automation exists because overcoming that grind is enjoyable.

## 27. The Beginning
There is no empire, factory, elaborate machine, established farm, comfortable bed or conveyor carrying ore to a refinery.

There is only an unexplored world, a player and the possibility of making something better.

A stick. A stone. An idea. Everything else is earned.

**Built for the joy of building.**

**Playable today. Better tomorrow.** (Development motto, not a claim of current playability.)

**Forever a work in progress.**

**We get better as we go. Always.**

**BEST BUILD WINS.**

## 28. Practice, Power and Production — Founding Addendum

**The Elder Scrolls IV: Oblivion** joins the genetic library as Keth'ar's all-time favorite game. Skills improve through their actual use. Repeated meaningful work improves relevant proficiency, yields, quality, efficiency and returns without arbitrary level caps. General experience does not replace discipline-specific practice.

Inspired by 7 Days to Die, powered tools (including augers), vehicles and machinery require appropriate fuel, battery charge or other energy inputs. Inspired by Mindustry, downstream congestion can propagate upstream: full buffers, blocked belts and inadequate processing capacity create meaningful logistical problems. These operating constraints coexist with the Fifty Oil Drum Doctrine: no inventory weight limits or encumbrance.

## 29. Awakening and Equipment
The player awakens without memory with a randomized starting outfit. Clothing provides meaningful stats, inventory slots and environmental protection. Appropriate equipment unlocks otherwise inaccessible climates. Parasite Eve inspires deep upgrades to individual items; Disgaea inspires a possible future item-exploration system. Gear durability and repair are deferred. Equipment may be replaced or continually improved through materials and modifications.

## 30. Randomized Beginnings and Nourishment
Roguelike-inspired starting loadouts include clothing, tools, equipment, food and water. Food and water support health, stamina and mana recovery; better foods provide better results. Cooking and resource acquisition become meaningful progression. Death and reset rules remain open.

## 31. Death — The Two Legacies
Death offers a choice: keep your upgraded gear and restart at level zero, or retain your leveling and awaken with a new randomized loadout. No compulsory corpse runs. Detailed persistence rules remain subject to design confirmation.

## 32. New Game Plus and Mercenaries
Evercraft will include New Game Plus and a Mercenaries-inspired challenge/replay mode, drawing inspiration from Resident Evil 4 and Mega Man. Exact carryover, unlocks and challenge rules will be developed through playtesting.
