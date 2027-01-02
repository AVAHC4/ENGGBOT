# ENGGBOT Source Snapshot

This file pins the exact repository state audited when building `ENGGBOT_MASTERY_BOOK/`.

| Property | Value |
|---|---|
| Repository Root | `/Users/akhil/Desktop/a/AnimatedLandingPage 8` |
| Snapshot Timestamp (UTC) | `2027-01-02T08:59:16.831295+00:00` |
| Git Branch | `main` |
| Git Commit (`HEAD`) | `8fba092816a1f37c5a10529ecd79b779ffc5c6b4` |
| Uncommitted Changes | `M AI_UI/src/components/ui/chat-message-list.tsx
?? ENGGBOT_MASTERY_BOOK/` |
| Total Tracked/Present Non-Skipped Files | `612` |
| Broad Core Project Text Files / Lines | `350 files / 48,735 lines` |
| Next.js API Route Handlers | `37` |
| SQL Files | `8` |

## Preservation Guarantee

- No files outside `ENGGBOT_MASTERY_BOOK/` were modified, deleted, or created.
- The existing uncommitted modification in `AI_UI/src/components/ui/chat-message-list.tsx` is preserved untouched.
- Private `.env*` files were excluded from content reading and hashing; only variable *names* from `.env.example` and source code references are recorded.

## Machine-Readable Inventory Files

- [files.json](inventory/files.json) — full per-file metadata, hashes, imports, exports, symbols
- [files.csv](inventory/files.csv) — tabular file list
- [dependencies.json](inventory/dependencies.json) / [dependencies.csv](inventory/dependencies.csv) — all 3 `package.json` manifests + direct import scan
- [env_vars.json](inventory/env_vars.json) — environment variable names only
- [api_routes.json](inventory/api_routes.json) — all 37 Next.js route handlers
- [sql_files.json](inventory/sql_files.json) — SQL files, declared objects, destructive `DROP` count
- [INVENTORY_SUMMARY.md](inventory/INVENTORY_SUMMARY.md) — human-readable summary
- [file_coverage.csv](coverage/file_coverage.csv) — per-file textbook coverage register

## Recheck on 2027-01-02 UTC at 09:07

The new inventory/baseline.json pins the same HEAD and the working copy, including the existing tracked modification above. No additional nonignored untracked application files were reported. The book itself was already untracked. All 612 paths agree and all compared historical hash prefixes matched. Current checks use full SHA-256 except for private metadata (size and modification time only, including .env-val). Line counts treat CRLF, CR and LF as line endings, including an unterminated last line. See tools/baseline.py for exclusions including symlinks, caches, dependency trees and build output. This comparison cannot detect changes within excluded trees. Run python3 tools/baseline.py here without initialization to compare.
