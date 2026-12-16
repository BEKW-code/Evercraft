# Evercraft saves • schema 1 history

One JSON object under localStorage key `evercraft-v1`. Same structure in exported JSON. Autosave follows gameplay actions. Menu Load reads the current autosave. Import validates before confirmation. Export is the portable backup.

- version is 1. x and y are signed safe integers, starting at 0,0. Water and unprotected tundra are invalid positions.
- All other numbers are nonnegative safe integers. seed selects terrain. day starts at 1, turn and xp start at 0. Level and caps derive from XP and clothes.
- hp, st and mp are bounded by 100, stamina cap and mana cap. fullUntil is the next allowed eating turn.
- outfit is Wizard robe, BDUs or Overalls. tool is Hatchet, Hammer or Shovel. axe, pick, knife and lining are equipped booleans.
- food, water, sticks, stones, fiber and wood count stack units. skill holds harvest counts for the same keys except water.
- used maps signed coordinate pairs like "2,-3" to absolute respawn turns.

If the current key is absent, read evercraft-prototype without deleting it. Unversioned saves use the same terrain hash. Missing day defaults to 1, skills, fiber, wood and fullUntil to zero, equipment flags to false. Legacy true depletion markers expire after 40 additional turns. Unsupported versions and malformed imports are rejected. Failed browser storage requires an exported backup.

## Active schema 2 • 2026-12-16

Autosave under evercraft-v2. If absent, read evercraft-v1 then evercraft-prototype. Older keys stay intact. Under version 2 the original tool and outfit fields remain starter tool and selected clothing. The legacy fullUntil field is retained but ignored. Additional fields are as follows.

- worn, insulated and the ownership flags shack, bench, workshop, steel, drill and shears are booleans. Workshop requires shack and bench. Insulation requires a lining. Tundra requires active insulation.
- wardrobe lists unique owned outfit strings. hand is empty, the starter tool name or an owned tool ID. axe, pick, knife and lining now mean ownership.
- chests is an array of objects with the six nonnegative stack counts. At most three positive stacks per chest.
- seen maps revealed coordinate pairs to true. nextMeal is a nonnegative Unix millisecond deadline.
- Migration equips the previous outfit and lining, then the first owned axe, pick or knife, falling back to the starter. New buildings and chests start empty. Digestion resets. Coordinates and terrain hash persist, biome thresholds change. Discovery starts around home and the current position because older saves had no route history.
