# First audit · evidence boundaries

The assessment estimated 339 files and 48,414 lines. The incoming broad classification reports 350 and 48,735, differences of 11 and 321. No original path list accompanies the estimate, so attributing this delta to a specific edit would be speculative. The new wider reading queue includes auxiliary code, documentation and test material. It measures review scope. All 37 historical Next route paths match the new path scan. HTTP methods need body-level review. Eight SQL files are source evidence only.

| Lock owner | React | Next | Tailwind | Other |
|---|---|---|---|---|
| root | 18.3.1 | — | 3.4.17 | Vite 5.4.19 |
| api | — | — | — | Express 4.21.2 |
| AI_UI | 18.3.1 | 14.2.4 | 4.1.11 | TS 5.8.3 |
| AI_UI/whatsapp-teams | 19.1.1 | 15.2.4 | 4.1.12 | separate manifest |

Each value comes from the matching package-lock.json packages entry at node_modules/name. The earlier inventory counted three manifests. Four give 285 declarations plus 3,948 non-root lock entries, including repeated names. Installed, used and deployed versions need separate evidence.

## Startup map

Read each row left to right. Arrows describe configured delegation. Brackets name separate processes or hosts. Dotted arrows show a possible request, never a captured trace.

    local root dev → [Vite, client] 5173 ... /api → [localhost] 3000
                   → [api dev] default 3000
    separate AI_UI dev → [Next] 3001

    root deployment rules → /AI_UI or /AI_UI/* → [workspace deployment]
                          → /_next/* or /workers/* → [workspace assets]

Sources are package.json lines 10–13, vite.config.ts 11 and 26–31, api/index.ts 226–228, AI_UI/package.json 6, vercel.json 8–21 and AI_UI/next.config.js 62–63. The API port may change independently of the proxy target. Root dev names two tasks. Starting Next requires a separate path. Rewrites cannot prove a remote host is healthy or identify its deployed commit.

## Discovery limits

tools/index.cjs uses the installed TypeScript parser without importing application code. inventory/modules.json records declarations and literal dynamic references. calls.json groups named call sites by nearest body. Identical names can refer to different functions. Components and hooks are naming candidates. Anonymous wrappers, non-JS languages, computed calls, indirect exports, HTML entry points and framework loading require manual review. Database candidates include literal from calls and simple SQL declarations. Quoted names, policies, columns, migrations and runtime schema remain open. Legacy, duplicate, mock, deployment and security assessments remain provisional. No production tests.
