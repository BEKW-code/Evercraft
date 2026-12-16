# Evercraft — Working Design

Status: proposals, not implemented mechanics. README.md is the vision.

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
