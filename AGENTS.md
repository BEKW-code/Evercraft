# Evercraft contributor instructions

Read README.md and HANDOFF.md first, then CHANGELOG.md, ERRATA.md, DESIGN.md, SAVE_SCHEMA.md and relevant source. Repository evidence outranks conversation memory. Do not invent history or claim tests not performed.

Keep each increment playable within its declared scope. Preserve working mechanics and save compatibility; use explicit schema versions and validated migrations. Prefer offline operation, understandable code, stable IDs and minimal dependencies. Never silently overwrite valid saves on import failure. Keep proposed features distinct from implemented features.

Before declaring completion, verify requirements, regressions, gameplay, persistence, accessibility and documentation. Record actual tests and limitations. Update HANDOFF.md and CHANGELOG.md; append numbered ERRATA entries for discovered failures and preserve resolved history. Update DESIGN.md and SAVE_SCHEMA.md when decisions change. Respect MIT licensing and avoid proprietary assets.

Best Build Wins. We get better as we go. Always.

## Gameplay ground rule
The Fifty Oil Drum Doctrine: fun outranks realism. Preserve slot-based, stackable inventory without weight limits, encumbrance or weight-based movement penalties. See DESIGN.md.

## Practice, power and production
Preserve Oblivion-inspired use-based uncapped skill progression with meaningful improvements in returns. Powered tools and vehicles require appropriate energy or fuel. Industrial systems must support meaningful downstream congestion and upstream backpressure when implemented. Do not confuse these constraints with prohibited inventory encumbrance. See DESIGN.md.

Preserve randomized starting loadout, equipment stat/slot modifiers, upgradeable individual gear and gear-based environmental access. Do not introduce durability or repair chores at this stage. Phaser is the proposed renderer; keep simulation independent and offline-capable. GitHub Pages is the selected public testing workflow.

## KAN (Known Authentic Nature)
Preserve character identity and visual continuity across every scene, item and menu. Use the approved original sprites in assets/build.webp and assets/atlas.webp as visual references. Match the detailed medieval 32-bit arcade-era treatment, perspective, pixel density, lighting, texture and palette. Compare new work beside those sprites at gameplay size, including at home (0,0) and in the relevant menus. Reuse the same frames across views. Flag any unverified comparison before release.

Do not ship vector/canvas stand-ins for finished bosses, equipment, food, stations or loot. Use approved atlases as the style source and inspect actual-size sprite comparisons (48 px menu and 120–150 px combat). Do not modify existing KAN-approved characters to match newly created art. Guardian balance changes must include ordinary and high-level gear/food cases, half-health failure at the relevant tier, a prepared victory, and save migration.
