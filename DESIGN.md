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
