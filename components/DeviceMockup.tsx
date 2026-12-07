"use client";

import { useEffect } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";

/** Wallpaper shown on both screens: deep navy with blue/violet bloom. */
const SCREEN_BG =
  "radial-gradient(70% 60% at 50% 38%, rgba(103,47,252,0.45), transparent 70%), radial-gradient(60% 50% at 20% 90%, rgba(59,130,246,0.35), transparent 70%), linear-gradient(180deg,#0B1020,#05070F)";

function Logo({ className }: { className: string }) {
  return (
    <Image
      src="/logo/CodePhilic_logo_vector.svg"
      alt="CodePhilic"
      width={231}
      height={257}
      unoptimized
      priority
      className={className}
    />
  );
}

function MacBook() {
  return (
    <div className="allow-shadow relative w-full">
      {/* Lid */}
      <div
        className="relative mx-auto aspect-[16/10] w-[88%] rounded-[20px] bg-[#1b1d26] p-[10px] sm:rounded-[26px] sm:p-[14px]"
        style={{
          boxShadow:
            "inset 0 0 0 1.5px rgba(255,255,255,0.14), 0 30px 60px -20px rgba(0,0,0,0.75)",
        }}
      >
        <div
          className="relative h-full w-full overflow-hidden rounded-[10px] sm:rounded-[14px]"
          style={{ background: SCREEN_BG }}
        >
          {/* Menu bar */}
          <div className="absolute inset-x-0 top-0 z-10 flex h-[6%] min-h-[14px] items-center justify-between bg-white/[0.06] px-3 text-[8px] text-white/70 backdrop-blur-md sm:text-[10px]">
            <div className="flex items-center gap-3 font-medium">
              <span className="size-2 rounded-full bg-white/80" />
              <span className="font-semibold">CodePhilic</span>
              <span className="hidden sm:inline">File</span>
              <span className="hidden sm:inline">Edit</span>
              <span className="hidden sm:inline">View</span>
            </div>
            <span className="font-code">9:41</span>
          </div>
          {/* Notch / camera */}
          <div className="absolute left-1/2 top-0 z-20 h-[3.5%] w-[12%] -translate-x-1/2 rounded-b-lg bg-black" />

          {/* Logo, title and motto */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-[2.5%] px-[6%] pb-[3%] pt-[5%] text-center">
            <Logo className="h-[42%] w-auto drop-shadow-[0_0_40px_rgba(124,78,251,0.6)]" />
            <span className="font-code text-[clamp(5px,0.9vw,11px)] font-bold uppercase tracking-[0.3em] text-[#93B4FF]">
              CodePhilic Limited
            </span>
            <h3 className="font-display text-[clamp(11px,3vw,38px)] font-semibold leading-none tracking-[-0.04em] text-white">
              We Architect Imagination
            </h3>
            <p className="font-display text-[clamp(7px,1.35vw,17px)] leading-none text-gradient-brand">
              Software for the Next Generation
            </p>
          </div>

          {/* Glass sheen */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/[0.07] via-transparent to-transparent" />
        </div>
      </div>

      {/* Base */}
      <div
        className="relative mx-auto h-[10px] w-full rounded-b-[18px] sm:h-[14px]"
        style={{
          background: "linear-gradient(180deg,#3a3d4a,#1a1c24)",
          boxShadow: "0 30px 60px -20px rgba(0,0,0,0.8)",
        }}
      >
        <div className="absolute left-1/2 top-0 h-[4px] w-[16%] -translate-x-1/2 rounded-b-md bg-black/50" />
      </div>
    </div>
  );
}

function IPhone() {
  return (
    <div className="relative aspect-[9/19.3] w-full">
      {/* side buttons */}
      <span className="absolute -left-[2px] top-[14%] h-[3.5%] w-[2px] rounded-l bg-[#8a8d99]" />
      <span className="absolute -left-[2px] top-[21%] h-[6.5%] w-[2px] rounded-l bg-[#8a8d99]" />
      <span className="absolute -left-[2px] top-[29%] h-[6.5%] w-[2px] rounded-l bg-[#8a8d99]" />
      <span className="absolute -right-[2px] top-[24%] h-[10%] w-[2px] rounded-r bg-[#8a8d99]" />
      {/* titanium frame */}
      <div
        className="allow-shadow absolute inset-0 rounded-[17%/7.8%] p-[2.2px]"
        style={{
          background: "linear-gradient(145deg,#d8dae3 0%,#6d707c 18%,#2b2d36 50%,#8b8e9a 82%,#e6e8ef 100%)",
          boxShadow: "0 40px 80px -16px rgba(0,0,0,0.85)",
        }}
      >
        <div className="h-full w-full rounded-[16.4%/7.5%] bg-black p-[3.2%]">
          <div
            className="relative h-full w-full overflow-hidden rounded-[13.5%/6.2%]"
            style={{ background: SCREEN_BG }}
          >
            {/* Dynamic Island */}
            <div className="absolute left-1/2 top-[1.6%] z-20 h-[3.3%] w-[29%] -translate-x-1/2 rounded-full bg-black" />
            {/* Status bar */}
            <div className="absolute inset-x-0 top-[1.7%] z-10 flex items-center justify-between px-[9%] text-[clamp(6px,0.9vw,11px)] font-semibold text-white">
              <span>9:41</span>
              <span className="flex items-center gap-[3px]">
                <svg viewBox="0 0 18 12" className="h-[0.9em] w-auto fill-white"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
                <svg viewBox="0 0 16 12" className="h-[0.9em] w-auto fill-white"><path d="M8 2.2c2.2 0 4.2.9 5.7 2.3l1.1-1.2A10.2 10.2 0 0 0 8 .5C5.4.5 3 1.5 1.2 3.3l1.1 1.2A8.4 8.4 0 0 1 8 2.2Zm0 3.4c1.3 0 2.5.5 3.4 1.3l1.1-1.2A7 7 0 0 0 8 3.9a7 7 0 0 0-4.5 1.8l1.1 1.2A5.2 5.2 0 0 1 8 5.6Zm0 3.3c-.7 0-1.3.3-1.8.7L8 11.5l1.8-1.9c-.5-.4-1.1-.7-1.8-.7Z"/></svg>
                <span className="relative h-[0.85em] w-[1.7em] rounded-[3px] border border-white/60 p-[1px]">
                  <span className="block h-full w-[80%] rounded-[1.5px] bg-white" />
                </span>
              </span>
            </div>

            {/* Logo */}
            <div className="absolute inset-x-0 bottom-[14%] top-[10%] flex flex-col items-center justify-center gap-[4%]">
              <Logo className="h-[46%] w-auto drop-shadow-[0_0_30px_rgba(124,78,251,0.65)]" />
              <span className="font-display text-[clamp(11px,2vw,26px)] font-semibold tracking-[-0.03em] text-white">
                CodePhilic
              </span>
            </div>
            <div className="absolute bottom-[1.8%] left-1/2 h-[0.5%] min-h-[3px] w-[34%] -translate-x-1/2 rounded-full bg-white/85" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/[0.09] via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeviceMockup() {
  return (
    <div className="relative mx-auto w-full max-w-5xl">
      {/* glow spilling out from the left and right sides of the devices */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[14%] top-1/2 h-[75%] w-[34%] -translate-y-1/2 rounded-full bg-[#3B82F6]/35 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[14%] top-1/2 h-[75%] w-[34%] -translate-y-1/2 rounded-full bg-[#8B5CF6]/40 blur-[120px]"
      />

      <div className="relative">
        <MacBook />
        <div className="absolute -bottom-4 right-[2%] z-10 w-[21%] min-w-[92px] sm:-bottom-8 sm:right-[0%]">
          <IPhone />
        </div>
      </div>
    </div>
  );
}

// The CodePhilic mark's geometry, minus its inner ribbon so a number can sit in the middle.
// Listed in the order the current "charges" them.
// stroke of the "P": 80 wide, 266 long, ending flush with the outer edge, on the axis from the hexagon centre (518,553) to its bottom corner
const BAR = "M478,791 L558,745 L558,1011 L478,1057 Z";

const FACETS = [
  { d: "M518,72 L90,318 Q70,330 70,352 L70,752 Q70,775 90,787 L445,992 L445,900 L150,729 L150,376 L518,164 Z", from: ["white", 45], to: ["black", 30], dir: [0, 0, 0.3, 1] },
  { d: "M518,72 L962,330 L886,376 L518,164 Z", from: ["black", 35], to: ["white", 40], dir: [0, 0, 1, 0] },
  { d: "M962,330 Q966,338 966,352 L966,652 Q966,665 962,672 L886,628 L886,376 Z", from: ["black", 15], to: ["white", 20], dir: [0, 0, 1, 0] },
  { d: "M886,628 L962,672 Q958,682 945,690 L558,914 L558,822 Z", from: ["black", 40], to: ["white", 10], dir: [0, 0, 1, 0] },
  { d: BAR, from: ["white", 50], to: ["black", 10], dir: [0, 0, 1, 0.6] },
  { d: BAR, transform: "rotate(-120 518 553)", from: ["black", 35], to: ["white", 25], dir: [0, 1, 1, 0] },
] as const;
const CHEVRONS = 5;
const shade = (color: string, [mix, amount]: readonly [string, number]) =>
  `color-mix(in srgb, ${color}, ${mix} ${amount}%)`;

const STATS = [
  { value: 10, suffix: "+", label: "Projects delivered", note: "Web, mobile & IoT", color: "#3B82F6" },
  { value: 7, suffix: "+", label: "Organizations", note: "Institutions & businesses", color: "#10B981" },
  { value: 4, suffix: "", label: "Owned products", note: "Built & operated by us", color: "#F59E0B" },
  { value: 2, suffix: "", label: "AI products", note: "In development", color: "#F43F5E" },
];

function CountUp({ to, delay }: { to: number; delay: number }) {
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) => Math.round(v));
  useEffect(() => {
    const controls = animate(value, to, { duration: 1, delay, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [to, delay, value]);
  return <motion.span>{rounded}</motion.span>;
}

// Power-on timeline (seconds): a dial lights up, its wire fills, the next dial lights up.
const START = 0.8;
const WIRE = 0.9;
const CHARGE = 0.45;
const powerAt = (i: number) => START + i * (CHARGE + WIRE);

/** Completed-work summary: logo-shaped dials that power up from left to right. */
export function HeroStats() {
  return (
    <div className="relative mx-auto grid w-full max-w-4xl grid-cols-2 gap-y-8 md:grid-cols-4">
      {/* one set of facet gradients per dial colour */}
      <svg aria-hidden className="absolute size-0">
        <defs>
          {STATS.flatMap(({ color }, i) =>
            FACETS.map(({ from, to, dir }, k) => (
              <linearGradient key={`${i}-${k}`} id={`stat-facet-${i}-${k}`} x1={dir[0]} y1={dir[1]} x2={dir[2]} y2={dir[3]}>
                <stop offset="0" style={{ stopColor: shade(color, from) }} />
                <stop offset="1" style={{ stopColor: shade(color, to) }} />
              </linearGradient>
            )),
          )}
        </defs>
      </svg>

      {STATS.map(({ value, suffix, label, note, color }, i) => {
        const on = powerAt(i);
        const next = STATS[i + 1];
        return (
          <div key={label} className="group relative flex flex-col items-center text-center">
            {/* >>> current flowing to the next dial, one chevron at a time */}
            {next && (
              <div
                aria-hidden
                className="absolute left-[calc(50%+62px)] top-[56px] hidden h-5 w-[calc(100%-124px)] items-center justify-evenly md:flex"
              >
                {Array.from({ length: CHEVRONS }, (_, k) => (
                  <span key={k} className="relative block h-4 w-2.5">
                    <svg viewBox="0 0 10 16" className="absolute inset-0 text-foreground/15">
                      <path d="M2 2 L8 8 L2 14" fill="none" stroke="currentColor" strokeWidth="3" />
                    </svg>
                    <motion.svg
                      viewBox="0 0 10 16"
                      className="absolute inset-0 overflow-visible"
                      style={{ filter: `drop-shadow(0 0 5px ${next.color})` }}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: on + CHARGE + k * (WIRE / CHEVRONS) }}
                    >
                      <path d="M2 2 L8 8 L2 14" fill="none" stroke={k < CHEVRONS / 2 ? color : next.color} strokeWidth="3" />
                    </motion.svg>
                  </span>
                ))}
              </div>
            )}

            {/* muted until the current reaches it */}
            <motion.div
              className="flex flex-col items-center"
              initial={{ filter: "grayscale(1)", opacity: 0.4 }}
              animate={{ filter: "grayscale(0)", opacity: 1 }}
              transition={{ duration: CHARGE, delay: on }}
            >
              <div className="relative h-[132px] w-[119px] transition-transform duration-500 group-hover:scale-110">
                <motion.span
                  aria-hidden
                  className="absolute inset-3 rounded-full blur-2xl"
                  style={{ background: color }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.8, 0.35] }}
                  transition={{ duration: 1, delay: on }}
                />

                <svg aria-hidden viewBox="62 62 912 1026" className="absolute inset-0 h-full w-full">
                  {FACETS.map((facet, k) => (
                    <g key={k} transform={"transform" in facet ? facet.transform : undefined}>
                      <path d={facet.d} className="fill-foreground/15" />
                      <motion.path
                        d={facet.d}
                        fill={`url(#stat-facet-${i}-${k})`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.18, delay: on + k * (CHARGE / FACETS.length) }}
                      />
                    </g>
                  ))}
                </svg>

                <div className="absolute inset-0 flex items-center justify-center pb-1.5">
                  <span className="font-display text-3xl font-bold leading-none tracking-[-0.02em] text-foreground tabular-nums">
                    <CountUp to={value} delay={on} />
                    <span style={{ color }}>{suffix}</span>
                  </span>
                </div>
              </div>

              <span className="mt-3 text-sm font-semibold text-foreground">{label}</span>
              <span className="text-xs text-foreground/55">{note}</span>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
