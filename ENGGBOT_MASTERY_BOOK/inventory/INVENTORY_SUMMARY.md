# Repository Inventory Summary

- **Snapshot UTC:** `2027-01-02T08:59:16.831295+00:00`
- **Git HEAD:** `8fba092816a1f37c5a10529ecd79b779ffc5c6b4` (branch `main`)
- **Uncommitted changes:** `M AI_UI/src/components/ui/chat-message-list.tsx
?? ENGGBOT_MASTERY_BOOK/`
- **Total non-skipped files:** **612** (excludes `node_modules`, `.git`, `.next`, `dist`, `__pycache__`, `venv`, `.vercel`, `ENGGBOT_MASTERY_BOOK`, `.DS_Store`)
- **Project-authored text/code files (broad core classes):** **350 files / 48,735 lines**
- **Next.js API route handlers:** **37**
- **SQL schema/migration files:** **8**
- **Referenced environment variable names (values never read):** **34**
- **Declared dependency entries across 3 manifests:** **227**

> **Comparison to initial technical assessment (~339 core files / ~48,414 lines / 37 API routes):**
> Exact counts vary depending on whether UI primitives, static HTML, backup files, `whatsapp-teams`, `python-clients`, and `attached_assets` are included. The table below breaks down every classification explicitly so there is zero ambiguity.

## Breakdown by Classification

| Classification | Files | Text Lines |
|---|---:|---:|
| `vendored_third_party` | 86 | 62,446 |
| `generated_artifact` | 6 | 52,385 |
| `unused_subapp` | 81 | 8,072 |
| `ui_primitive_ai_ui` | 44 | 5,702 |
| `ui_primitive_client` | 49 | 5,274 |
| `active_core_lib` | 23 | 5,195 |
| `active_core_ai_ui_component` | 21 | 4,991 |
| `active_core_client` | 53 | 4,577 |
| `active_core_nextjs_app` | 29 | 3,895 |
| `active_core_api_route` | 37 | 3,669 |
| `active_core_teams_ui` | 8 | 2,741 |
| `active_core_context` | 5 | 1,577 |
| `active_supporting_ai_ui` | 11 | 1,543 |
| `express_backend` | 12 | 1,422 |
| `active_core_ai_lib` | 5 | 1,253 |
| `reference_asset` | 8 | 1,088 |
| `configuration` | 28 | 998 |
| `root_duplicate_or_stray` | 4 | 991 |
| `active_core_java_runner` | 2 | 892 |
| `developer_tooling` | 6 | 728 |
| `active_core_worker` | 2 | 726 |
| `database_schema` | 8 | 682 |
| `legacy_backend` | 4 | 579 |
| `tooling_or_test_experiment` | 8 | 520 |
| `static_public_client` | 11 | 467 |
| `shared_code` | 4 | 460 |
| `documentation` | 5 | 445 |
| `legacy_or_experiment_worker` | 2 | 424 |
| `backup_file` | 3 | 362 |
| `active_core_tinyasr` | 3 | 357 |
| `generated_or_test_report` | 1 | 185 |
| `config_legacy_or_editor` | 5 | 88 |
| `active_supporting_sw` | 1 | 70 |
| `legacy_or_unused_html` | 1 | 64 |
| `static_public_ai_ui` | 6 | 16 |
| `generated_binary` | 10 | 0 |
| `sensitive_config` | 7 | 0 |
| `binary_asset` | 5 | 0 |
| `vendored_binary_wasm` | 4 | 0 |
| `generated_or_data_artifact` | 3 | 0 |
| `other` | 1 | 0 |

## Next.js API Routes (37 Verified)

| # | Endpoint | Methods | Lines | Source File |
|---:|---|---|---:|---|
| 1 | `/api/auth/google` | GET | 51 | `AI_UI/src/app/api/auth/google/route.ts` |
| 2 | `/api/auth/google/callback` | GET | 101 | `AI_UI/src/app/api/auth/google/callback/route.ts` |
| 3 | `/api/auth/login-password` | POST | 69 | `AI_UI/src/app/api/auth/login-password/route.ts` |
| 4 | `/api/auth/otp/send` | POST | 57 | `AI_UI/src/app/api/auth/otp/send/route.ts` |
| 5 | `/api/auth/otp/verify` | POST | 149 | `AI_UI/src/app/api/auth/otp/verify/route.ts` |
| 6 | `/api/auth/reset-password` | POST | 101 | `AI_UI/src/app/api/auth/reset-password/route.ts` |
| 7 | `/api/auth/status` | GET | 7 | `AI_UI/src/app/api/auth/status/route.ts` |
| 8 | `/api/chat` | POST | 142 | `AI_UI/src/app/api/chat/route.ts` |
| 9 | `/api/chat/stream` | POST | 432 | `AI_UI/src/app/api/chat/stream/route.ts` |
| 10 | `/api/compile` | POST | 16 | `AI_UI/src/app/api/compile/route.ts` |
| 11 | `/api/conversations` | GET, POST | 104 | `AI_UI/src/app/api/conversations/route.ts` |
| 12 | `/api/conversations/[id]` | DELETE, GET, PUT | 198 | `AI_UI/src/app/api/conversations/[id]/route.ts` |
| 13 | `/api/conversations/[id]/messages` | DELETE, POST | 108 | `AI_UI/src/app/api/conversations/[id]/messages/route.ts` |
| 14 | `/api/document-generation` | POST | 14 | `AI_UI/src/app/api/document-generation/route.ts` |
| 15 | `/api/files/process` | POST | 424 | `AI_UI/src/app/api/files/process/route.ts` |
| 16 | `/api/health` | GET | 8 | `AI_UI/src/app/api/health/route.ts` |
| 17 | `/api/invites` | GET | 46 | `AI_UI/src/app/api/invites/route.ts` |
| 18 | `/api/invites/[inviteId]/accept` | POST | 57 | `AI_UI/src/app/api/invites/[inviteId]/accept/route.ts` |
| 19 | `/api/invites/[inviteId]/decline` | POST | 43 | `AI_UI/src/app/api/invites/[inviteId]/decline/route.ts` |
| 20 | `/api/projects` | GET, POST | 120 | `AI_UI/src/app/api/projects/route.ts` |
| 21 | `/api/projects/[id]` | DELETE, GET, PUT | 162 | `AI_UI/src/app/api/projects/[id]/route.ts` |
| 22 | `/api/projects/[id]/conversations` | GET, POST | 118 | `AI_UI/src/app/api/projects/[id]/conversations/route.ts` |
| 23 | `/api/projects/[id]/conversations/[convId]` | DELETE, GET, PUT | 172 | `AI_UI/src/app/api/projects/[id]/conversations/[convId]/route.ts` |
| 24 | `/api/projects/[id]/conversations/[convId]/messages` | DELETE, POST | 109 | `AI_UI/src/app/api/projects/[id]/conversations/[convId]/messages/route.ts` |
| 25 | `/api/settings` | GET, PUT | 101 | `AI_UI/src/app/api/settings/route.ts` |
| 26 | `/api/teams` | GET, POST | 82 | `AI_UI/src/app/api/teams/route.ts` |
| 27 | `/api/teams/[id]` | DELETE | 36 | `AI_UI/src/app/api/teams/[id]/route.ts` |
| 28 | `/api/teams/[id]/archive` | POST | 36 | `AI_UI/src/app/api/teams/[id]/archive/route.ts` |
| 29 | `/api/teams/[id]/invites` | POST | 64 | `AI_UI/src/app/api/teams/[id]/invites/route.ts` |
| 30 | `/api/teams/[id]/members` | GET, POST | 55 | `AI_UI/src/app/api/teams/[id]/members/route.ts` |
| 31 | `/api/teams/[id]/members/[email]` | DELETE | 60 | `AI_UI/src/app/api/teams/[id]/members/[email]/route.ts` |
| 32 | `/api/teams/[id]/messages` | GET, POST | 80 | `AI_UI/src/app/api/teams/[id]/messages/route.ts` |
| 33 | `/api/teams/[id]/messages/[messageId]` | DELETE | 58 | `AI_UI/src/app/api/teams/[id]/messages/[messageId]/route.ts` |
| 34 | `/api/teams/[id]/stream` | GET | 76 | `AI_UI/src/app/api/teams/[id]/stream/route.ts` |
| 35 | `/api/teams/[id]/unarchive` | POST | 36 | `AI_UI/src/app/api/teams/[id]/unarchive/route.ts` |
| 36 | `/api/teams/archived` | GET | 45 | `AI_UI/src/app/api/teams/archived/route.ts` |
| 37 | `/api/transcribe` | POST | 132 | `AI_UI/src/app/api/transcribe/route.ts` |

## SQL Files

| File | Lines | Destructive `DROP` matches | Objects declared |
|---|---:|---:|---|
| `AI_UI/supabase/conversations_schema.sql` | 76 | 5 | "service, idx_conversation_messages_conv_id, idx_conversation_messages_timestamp, idx_conversations_pinned_updated, idx_conversations_project_id, idx_conversations_updated, idx_conversations_user_email, public.conversation_messages |
| `AI_UI/supabase/email_auth_migration.sql` | 16 | 0 | idx_users_email, on |
| `AI_UI/supabase/migrations/20240101000000_create_profiles.sql` | 42 | 0 | "Public, "Users, on_auth_user_created, profiles, public.handle_new_user |
| `AI_UI/supabase/migrations/20260725000000_add_conversation_pinning.sql` | 6 | 0 | idx_conversations_pinned_updated |
| `AI_UI/supabase/projects_schema.sql` | 105 | 8 | "service, idx_project_conversation_messages_conv_id, idx_project_conversation_messages_timestamp, idx_project_conversations_project_id, idx_project_conversations_updated, idx_project_conversations_user_email, idx_projects_updated, idx_projects_user_email |
| `AI_UI/supabase/teams_schema.sql` | 182 | 5 | "service, IF, idx_messages_team_created, idx_team_invites_email, idx_team_invites_team, idx_team_members_email, public.messages, public.team_invites |
| `AI_UI/supabase/user_settings_schema.sql` | 48 | 2 | "service, idx_user_settings_email, public.user_settings |
| `create-team-tables.sql` | 207 | 0 | "Team, "Users, create_invitation_notification, create_invitation_notification_trigger, handle_invitation_response, handle_invitation_response_trigger, idx_team_invitations_invitee_email, idx_team_invitations_status |

## Environment Variable Names Referenced (Values Never Read)

| Variable Name | Referenced In (count) | Sample Files |
|---|---:|---|
| `APP_SESSION_SECRET` | 2 | `AI_UI/.env.example`, `AI_UI/src/lib/password-reset-token.ts` |
| `AUTH_REDIRECT_URL` | 3 | `api/auth/email.ts`, `api/auth/google.ts`, `api/auth/password.ts` |
| `BASE_URL` | 3 | `api/auth/email.ts`, `api/auth/google.ts`, `api/auth/password.ts` |
| `BYTEZ_API_KEY` | 4 | `.env.example`, `AI_UI/.env.example`, `AI_UI/src/app/api/transcribe/route.ts` |
| `CALLBACK_URL` | 1 | `api/auth/google.ts` |
| `CLIENT_URL` | 8 | `.env.example`, `AI_UI/.env.example`, `api/api-auth.js` |
| `DATABASE_URL` | 1 | `drizzle.config.ts` |
| `GOOGLE_CLIENT_ID` | 8 | `.env.example`, `AI_UI/.env.example`, `AI_UI/src/app/api/auth/google/callback/route.ts` |
| `GOOGLE_CLIENT_SECRET` | 7 | `.env.example`, `AI_UI/.env.example`, `AI_UI/src/app/api/auth/google/callback/route.ts` |
| `GROQ_API_KEY` | 4 | `AI_UI/.env.example`, `AI_UI/src/app/api/chat/route.ts`, `AI_UI/src/app/api/chat/stream/route.ts` |
| `JUDGE0_API_KEY` | 3 | `.env.example`, `AI_UI/.env.example`, `AI_UI/src/lib/judge0.ts` |
| `NEXT_PUBLIC_JUDGE0_API_KEY` | 1 | `AI_UI/src/lib/judge0.ts` |
| `NEXT_PUBLIC_MAIN_APP_URL` | 6 | `AI_UI/.env.example`, `AI_UI/src/app/AI_UI/page.tsx`, `AI_UI/src/app/api/auth/google/callback/route.ts` |
| `NEXT_PUBLIC_SEARCH_API_KEY` | 1 | `AI_UI/src/lib/web-search.ts` |
| `NEXT_PUBLIC_SEARCH_API_URL` | 1 | `AI_UI/src/lib/web-search.ts` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 4 | `AI_UI/.env.example`, `AI_UI/src/lib/supabase-client.ts`, `AI_UI/src/lib/supabase.ts` |
| `NEXT_PUBLIC_SUPABASE_URL` | 5 | `AI_UI/.env.example`, `AI_UI/src/lib/supabase-admin.ts`, `AI_UI/src/lib/supabase-client.ts` |
| `NEXT_PUBLIC_VITE_APP_URL` | 1 | `AI_UI/src/lib/auth-helpers.ts` |
| `NODE_ENV` | 7 | `.env.example`, `AI_UI/src/app/api/auth/otp/verify/route.ts`, `AI_UI/src/app/api/auth/reset-password/route.ts` |
| `NVIDIA_API_KEY` | 3 | `AI_UI/speech_recognition.py`, `server/routes.ts`, `test-riva.js` |
| `OPENAI_API_KEY` | 1 | `AI_UI/src/app/api/transcribe/route.ts` |
| `OPENROUTER_API_KEY` | 3 | `.env.example`, `AI_UI/.env.example`, `api/.env.example` |
| `PORT` | 3 | `.env.example`, `api/index.ts`, `server/routes.ts` |
| `SESSION_SECRET` | 5 | `.env.example`, `AI_UI/.env.example`, `AI_UI/src/lib/password-reset-token.ts` |
| `SUPABASE_ANON_KEY` | 4 | `.env.example`, `api/api-auth.js`, `api/api-main.js` |
| `SUPABASE_SERVICE_KEY` | 1 | `.env.example` |
| `SUPABASE_SERVICE_ROLE_KEY` | 6 | `AI_UI/.env.example`, `AI_UI/src/lib/password-reset-token.ts`, `AI_UI/src/lib/supabase-admin.ts` |
| `SUPABASE_URL` | 7 | `.env.example`, `api/api-auth.js`, `api/api-main.js` |
| `VAAYA_API_KEY` | 5 | `AI_UI/.env.example`, `AI_UI/src/app/api/chat/route.ts`, `AI_UI/src/app/api/chat/stream/route.ts` |
| `VAAYA_MODEL` | 1 | `autogit.py` |
| `VITE_AI_UI_URL` | 1 | `client/src/pages/chat-dashboard.tsx` |
| `VITE_API_URL` | 7 | `client/.env.example`, `client/index.html`, `client/src/App.tsx` |
| `VITE_SUPABASE_ANON_KEY` | 1 | `client/.env.example` |
| `VITE_SUPABASE_URL` | 1 | `client/.env.example` |
