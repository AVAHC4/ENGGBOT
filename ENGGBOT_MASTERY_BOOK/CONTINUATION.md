# Resume at 02.07

Read AGENTS.md, MASTER_PROMPT.md including §21, PLAN.md, PROGRESS.md, the relevant volume README, 02.06, reviews/outline.md, coverage/chapters.json and tools/evidence.json. Run python3 tools/check.py from the book directory. Investigate any baseline drift without changing application files. Do not initialize another baseline.

Next outline 02.07, boundaries and encapsulation. Inspect AI_UI/src/lib/bundler.ts 11–48 and AI_UI/src/components/compiler.tsx 118, 164–166, 232–234, 263–272 and 359. Trace the file collection and separate the class's available operations from the calls evidenced in the compiler. Use a synthetic collection and avoid executing the application.

Check the weekly Codex allowance after each batch. The requested stopping point is 80% remaining.

Generated registers come from tools/plan.py, tools/syllabus.txt, inventory and the review ledger. Keep new manual evidence in separate inputs. Do not overwrite reviewed changes by blindly regenerating. Add exact excerpt intervals in tools/evidence.json. Run python3 tools/plan.py and python3 tools/check.py. Record both review passes, map new IDs to the review in tools/reviews.json and add approved IDs to tools/reviewed.json only after passing. Rebuild registers and editions, run node tools/search-test.cjs then python3 tools/check.py. Update the checkpoint. Add new lab checks to tools/check.py. Overlapping excerpts are tracked by chapter ID.
