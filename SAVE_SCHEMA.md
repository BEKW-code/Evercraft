# Evercraft saves • schema 1

One JSON object under localStorage key `evercraft-v1`. Same structure in exported JSON. Autosave follows gameplay actions. Menu Load reads the current autosave. Import validates before confirmation. Export is the portable backup.

- version is 1. x and y are signed safe integers, starting at 0,0. Water and unprotected tundra are invalid positions.
- All other numbers are nonnegative safe integers. seed selects terrain. day starts at 1, turn and xp start at 0. Level and caps derive from XP and clothes.
- hp, st and mp are bounded by 100, stamina cap and mana cap. fullUntil is the next allowed eating turn.
- outfit is Wizard robe, BDUs or Overalls. tool is Hatchet, Hammer or Shovel. axe, pick, knife and lining are equipped booleans.
- food, water, sticks, stones, fiber and wood count stack units. skill holds harvest counts for the same keys except water.
- used maps signed coordinate pairs like "2,-3" to absolute respawn turns.

If the current key is absent, read evercraft-prototype without deleting it. Unversioned saves use the same terrain hash. Missing day defaults to 1, skills, fiber, wood and fullUntil to zero, equipment flags to false. Legacy true depletion markers expire after 40 additional turns. Unsupported versions and malformed imports are rejected. Failed browser storage requires an exported backup.
