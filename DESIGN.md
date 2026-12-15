# Evercraft — Working Design

Status: proposals, not implemented mechanics. README.md is the vision.

## v0.0.1
Single portable HTML file with simulation state separated from rendering. Tile-based overworld; keyboard and on-screen movement; gather sticks and stones; inventory; stamina and XP; unlimited levels; sleep at starting location; at least one primitive tool recipe. Local persistence and portable validated save import/export. Accessible Errata reporting. Choose and document map dimensions, action costs, XP curve, recipe inputs and recovery values during implementation. Avoid softlocks when stamina runs out away from home.

## Later systems
Sleep quality upgrades; procedural cave with deepest unlocked floor as default entry and earlier tiers selectable; tier-specific enemies and materials; retreat with loot; agriculture and selling; fire and metallurgy; persistent modular vehicles; physical conveyors and routing; hybrid offline production with capacity and overflow; tower defense deferred. Do not implement all systems at once.

## Acceptance
Verify movement boundaries, gathering conservation, crafting input checks, stamina and sleep, leveling, save round trip, invalid import rejection, offline operation and accessible controls. Document actual test outcomes.
