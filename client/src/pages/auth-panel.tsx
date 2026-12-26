import { useId } from "react";
import { Logo } from "@/components/logo";

const traces = [
  { path: "M0 160 H220 V80 H520 V0", end: [520, 0], corners: [[220, 160], [220, 80], [520, 80]] },
  { path: "M800 300 H620 V420 H400 V520 H0", end: [0, 520], corners: [[620, 300], [620, 420], [400, 420], [400, 520]] },
  { path: "M120 800 V640 H340 V560 H640 V800", end: [640, 800], corners: [[120, 640], [340, 640], [340, 560], [640, 560]] },
  { path: "M800 620 H700 V700 H560 V800", end: [560, 800], corners: [[700, 620], [700, 700], [560, 700]] },
  { path: "M800 500 H740 V540 H680 V580", end: [680, 580], corners: [[740, 500], [740, 540], [680, 540]] },
  { path: "M480 0 V120 H680 V200 H800", end: [800, 200], corners: [[480, 120], [680, 120], [680, 200]] },
];

function CircuitLines() {
  const id = useId();
  const lines = traces.map(({ path, end }) => (
    <g key={path}>
      <path d={path} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      <circle cx={end[0]} cy={end[1]} r="3" fill="currentColor" />
    </g>
  ));

  return (
    <svg aria-hidden="true" className="auth-circuit" viewBox="0 0 800 800" preserveAspectRatio="xMinYMid slice">
      <defs>
        <linearGradient id={id + "-fade"}>
          <stop offset="0" stopColor="black" />
          <stop offset=".5" stopColor="white" />
          <stop offset="1" stopColor="black" />
        </linearGradient>
        <mask id={id + "-mask"} maskUnits="userSpaceOnUse" x="-400" y="-400" width="1600" height="1600">
          <g transform="rotate(20 400 400)">
            <rect className="auth-sweep" y="-400" width="320" height="1600" fill={`url(#${id}-fade)`} />
          </g>
        </mask>
      </defs>
      <g className="auth-traces">{lines}</g>
      <g className="hidden lg:inline">
        {traces.flatMap(trace => trace.corners).map(([x, y], index) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="2" fill="var(--auth-border)" />
            <circle className="auth-pulse" cx={x} cy={y} r="2" stroke="currentColor" fill="none"
              vectorEffect="non-scaling-stroke" style={{ animationDelay: `${index * 0.2}s` }} />
          </g>
        ))}
      </g>
      <g className="auth-light" strokeWidth="1.5" mask={`url(#${id}-mask)`}>{lines}</g>
    </svg>
  );
}

const brands = [1, 2, 3, 4, 5].map(number => ({
  light: new URL(`../assets/auth/logoipsum-muted-${number}.svg`, import.meta.url).href,
  dark: new URL(`../assets/auth/logoipsum-muted-white-${number}.svg`, import.meta.url).href,
}));

export function AuthPanel({ signUp }: { signUp: boolean }) {
  return (
    <aside className="auth-panel relative order-2 flex flex-col overflow-hidden border-t lg:order-1 lg:col-span-5 lg:border-r lg:border-t-0 xl:col-span-4">
      <CircuitLines />
      <header className="relative px-6 py-6 sm:px-10">
        <a href="/" className="flex w-fit items-center gap-2" aria-label="ENGGBOT">
          <Logo className="size-8" />
          <span className="text-xl font-bold tracking-tight">ENGGBOT</span>
        </a>
      </header>
      <div className="auth-headline relative flex flex-1 flex-col items-start justify-center gap-6 px-6 pt-6 pb-10 sm:px-10 lg:pt-10 lg:pb-12">
        <p className="auth-caption">{signUp ? "Join ENGGBOT" : "Your AI study companion"}</p>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl xl:text-7xl 2xl:text-8xl">
          Your smartest study session starts here.
        </h1>
        <p className="auth-description max-w-md text-lg">
          {signUp
            ? "Create an account to ask questions from your course notes, textbooks, and slides."
            : "Sign in to pick up your study chats, course notes, and answers right where you left off."}
        </p>
      </div>
      <div className="relative flex flex-col gap-4 py-8">
        <div className="auth-caption flex items-center gap-4 px-6 sm:px-10">
          <span className="flex-1 border-t border-dashed" />
          Trusted by teams building with us
          <span className="flex-1 border-t border-dashed" />
        </div>
        <div className="auth-brands flex gap-4 overflow-hidden" aria-hidden="true">
          {[0, 1, 2, 3].map(row => (
            <div key={row} className="auth-marquee flex shrink-0 gap-4">
              {brands.map(({ light, dark }) => (
                <span key={light} className="shrink-0 px-4">
                  <img className="h-7 w-auto dark:hidden" src={light} alt="" />
                  <img className="hidden h-7 w-auto dark:block" src={dark} alt="" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
