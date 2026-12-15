# Save Schema

Status: design requirements only. No save format or migration is implemented yet.

The first implementation must declare a schema version and preserve world seed and modifications, player location, inventory, stamina, XP/level, day/time, starting location and other implemented persistent state. Stable IDs must not depend on display names. Validate imported data before replacing current state; preserve a valid save if import fails. Document exact fields, types, constraints, defaults and migrations here when implemented. Test export/import round trips and malformed or unsupported saves. Never claim compatibility without verification.
