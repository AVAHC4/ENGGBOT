import { Terminal, Database, Network, ShieldCheck } from "lucide-react"

export default function Features() {
  return (
    <section
      id="features"
      className="relative w-full bg-white py-24 font-sans text-neutral-950 selection:bg-neutral-950 selection:text-white dark:bg-black dark:text-white dark:selection:bg-white dark:selection:text-black sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">

        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-black/[0.12] bg-black/[0.03] px-3 py-1 text-xs font-medium uppercase tracking-widest text-neutral-600 dark:border-white/[0.12] dark:bg-white/[0.03] dark:text-neutral-400">
            ENGGBOT Capabilities
          </div>
          <h2 className="mb-4 max-w-3xl text-balance text-4xl font-medium tracking-tighter text-neutral-950 dark:text-white sm:text-5xl md:text-6xl">
            Everything you need. <br className="hidden sm:block" />
            <span className="text-neutral-400 dark:text-neutral-600">Built for your syllabus.</span>
          </h2>
          <p className="max-w-2xl text-balance text-base text-neutral-600 dark:text-neutral-400 sm:text-lg">
            Course-driven AI built for engineering students. From professors' notes and slides to textbooks—accurate, syllabus-grounded answers.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">

          {/* Feature 1: Large Card (Course-Grounded Answers) */}
          <div className="group flex min-h-[320px] flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-[#fafafa] transition-colors hover:border-black/[0.15] dark:border-white/[0.08] dark:bg-[#050505] dark:hover:border-white/[0.15] md:col-span-2">
            <div className="relative flex flex-1 items-center justify-center p-8">
              {/* Minimalist Terminal UI Mock */}
              <div className="w-full max-w-md overflow-hidden rounded-lg border border-black/[0.08] bg-white font-mono text-[11px] leading-relaxed text-neutral-500 dark:border-white/[0.08] dark:bg-black sm:text-xs">
                <div className="flex border-b border-black/[0.08] px-4 py-2 dark:border-white/[0.08]">
                  <div className="flex gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-black/[0.15] dark:bg-white/[0.15]" />
                    <div className="h-2 w-2 rounded-full bg-black/[0.15] dark:bg-white/[0.15]" />
                    <div className="h-2 w-2 rounded-full bg-black/[0.15] dark:bg-white/[0.15]" />
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between gap-4">
                    <span className="text-neutral-950 dark:text-white">enggbot ask --course syllabus</span>
                    <span>[OK]</span>
                  </div>
                  <div className="mt-2 flex justify-between gap-4 text-neutral-600 dark:text-neutral-400">
                    <span>searching professors' notes...</span>
                    <span>matched</span>
                  </div>
                  <div className="flex justify-between gap-4 text-neutral-600 dark:text-neutral-400">
                    <span>checking slides &amp; textbooks...</span>
                    <span>verified</span>
                  </div>
                  <div className="flex justify-between gap-4 text-neutral-600 dark:text-neutral-400">
                    <span>reasoning with study context...</span>
                    <span>ready</span>
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-black/[0.08] pt-4 text-neutral-950 dark:border-white/[0.08] dark:text-white">
                    <span className="flex h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-neutral-950 dark:bg-white" />
                    Grounded in your university materials
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t border-black/[0.06] bg-black/[0.01] p-6 dark:border-white/[0.04] dark:bg-white/[0.01]">
              <div className="mb-2 flex items-center gap-2 text-neutral-950 dark:text-white">
                <Terminal className="h-4 w-4" />
                <h3 className="text-sm font-medium">Instant Course Answers</h3>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Get explanations sourced directly from professors' notes, slides, and textbooks—tailored to your syllabus in seconds.
              </p>
            </div>
          </div>

          {/* Feature 2: Small Card (Faculty-Validated Content) */}
          <div className="group flex min-h-[320px] flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-[#fafafa] transition-colors hover:border-black/[0.15] dark:border-white/[0.08] dark:bg-[#050505] dark:hover:border-white/[0.15]">
            <div className="flex flex-1 items-center justify-center p-8">
              {/* Minimalist Data Structure Mock */}
              <div className="flex w-full flex-col gap-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex h-8 w-full items-center justify-between rounded border border-black/[0.06] bg-black/[0.02] px-3 dark:border-white/[0.04] dark:bg-white/[0.02]"
                  >
                    <div className="h-1 w-12 rounded bg-black/[0.2] dark:bg-white/[0.2]" />
                    <div className="h-1 w-4 rounded bg-black/[0.1] dark:bg-white/[0.1]" />
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-black/[0.06] bg-black/[0.01] p-6 dark:border-white/[0.04] dark:bg-white/[0.01]">
              <div className="mb-2 flex items-center gap-2 text-neutral-950 dark:text-white">
                <Database className="h-4 w-4" />
                <h3 className="text-sm font-medium">Faculty-Validated Content</h3>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Cross-checked with university materials, past papers, and exam prep quizzes you can trust.
              </p>
            </div>
          </div>

          {/* Feature 3: Small Card (Privacy-First Design) */}
          <div className="group flex min-h-[320px] flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-[#fafafa] transition-colors hover:border-black/[0.15] dark:border-white/[0.08] dark:bg-[#050505] dark:hover:border-white/[0.15]">
            <div className="flex flex-1 items-center justify-center p-8">
              {/* Minimalist Session Mock */}
              <div className="w-full max-w-[200px] break-all font-mono text-[10px] leading-tight text-neutral-500 dark:text-neutral-600">
                <span className="text-neutral-950 dark:text-white">session_</span>
                private_encrypted_local
                <br />
                <br />
                <div className="my-2 h-px w-full bg-black/[0.08] dark:bg-white/[0.08]" />
                OAUTH 2.0 / PRIVATE HISTORY
              </div>
            </div>
            <div className="border-t border-black/[0.06] bg-black/[0.01] p-6 dark:border-white/[0.04] dark:bg-white/[0.01]">
              <div className="mb-2 flex items-center gap-2 text-neutral-950 dark:text-white">
                <ShieldCheck className="h-4 w-4" />
                <h3 className="text-sm font-medium">Privacy-First Design</h3>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Sign in securely with Google OAuth. No personal data collection—your queries and history remain confidential.
              </p>
            </div>
          </div>

          {/* Feature 4: Large Card (Multilingual & Reasoning Mode) */}
          <div className="group flex min-h-[320px] flex-col overflow-hidden rounded-xl border border-black/[0.08] bg-[#fafafa] transition-colors hover:border-black/[0.15] dark:border-white/[0.08] dark:bg-[#050505] dark:hover:border-white/[0.15] md:col-span-2">
            <div className="relative flex flex-1 items-center justify-center p-8">
              {/* Minimalist Chat API Mock */}
              <div className="flex w-full max-w-md flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-8 items-center rounded border border-black/[0.08] bg-white px-3 font-mono text-xs text-neutral-950 dark:border-white/[0.08] dark:bg-black dark:text-white">
                    POST
                  </div>
                  <div className="flex-1 rounded border border-black/[0.08] bg-white px-3 py-2 font-mono text-xs text-neutral-500 dark:border-white/[0.08] dark:bg-black">
                    enggbot.me/api/chat
                  </div>
                </div>
                <div className="pl-[60px]">
                  <div className="h-6 border-l border-black/[0.12] dark:border-white/[0.12]" />
                </div>
                <div className="flex items-center justify-between gap-3 rounded border border-black/[0.08] bg-black/[0.02] p-3 font-mono text-xs text-neutral-600 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-neutral-400">
                  <span className="min-w-0 truncate">{`{ "lang": "en|hi|te|ta", "mode": "thinking" }`}</span>
                  <span className="shrink-0 text-neutral-950 dark:text-white">200 OK</span>
                </div>
              </div>
            </div>
            <div className="border-t border-black/[0.06] bg-black/[0.01] p-6 dark:border-white/[0.04] dark:bg-white/[0.01]">
              <div className="mb-2 flex items-center gap-2 text-neutral-950 dark:text-white">
                <Network className="h-4 w-4" />
                <h3 className="text-sm font-medium">Multilingual &amp; Reasoning Mode</h3>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Ask in English, Hindi, Telugu, or Tamil and toggle step-by-step thinking mode for complex engineering problems.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}