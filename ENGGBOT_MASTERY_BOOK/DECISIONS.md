# Decisions

- Preserve the incoming snapshot, CSV and inventory exports as historical evidence. Current working-tree authority is inventory/baseline.json. Current educational status lives in coverage/*.json.
- Stable IDs use volume.lesson. Add letter suffixes for inserted lessons. Concept prerequisites inherit chapter prerequisites, then follow local teaching order. This is a conservative reading order, pending finer concept edges.
- Use exact excerpts, line-numbered from one. Source paths are relative to the application root. Text figures remain legible offline. Defer full syntax to its own lesson while reading each quoted fragment in ordinary language.
- Never promote historical activity labels from filename alone. Track potential duplicates independently.

- Track overlapping excerpts once per line interval with all contributing chapter identifiers. Count quoted generated and upstream lines separately. Use paper models, simulated document objects and an independent clock for browser teaching examples.
