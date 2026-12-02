"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Building2, Rocket, ShieldCheck } from "lucide-react";

const stats = [
  { count: 10, suffix: "+", label: "Software Projects", description: "Web, mobile and cloud systems delivered" },
  { count: 7, suffix: "+", label: "Organizations", description: "Organizations and institutions served" },
  { count: 4, suffix: "", label: "Owned Products", description: "CodePhilic-owned and operated" },
  { count: 2, suffix: "", label: "AI Products", description: "Currently under development" },
];

const highlights = [
  {
    title: "Who We Are",
    Icon: Building2,
    body: "CodePhilic Limited is a Bangladesh-registered technology company building its own software products, scalable SaaS platforms and AI solutions, while developing custom digital systems for organizations, institutions and businesses.",
  },
  {
    title: "What We Do",
    Icon: Rocket,
    body: "We build technology from idea to deployment — from zero-to-one MVPs and product development to scalable web and mobile platforms, APIs, cloud infrastructure and AI-powered systems.",
  },
  {
    title: "Why Us",
    Icon: ShieldCheck,
    body: "We combine product thinking with strong engineering to build technology that is reliable, scalable and practical. We focus on clean architecture, thoughtful design, transparent development and long-term value — whether we're building our own products or solving complex problems for clients and institutions.",
  },
];

/** Counts from 0 to `to` once `start` becomes true. */
function CountUp({
  to,
  suffix,
  start,
  delay = 0,
}: {
  to: number;
  suffix: string;
  start: boolean;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) => Math.round(v));

  useEffect(() => {
    if (!start) return;
    if (reduce) {
      value.set(to);
      return;
    }
    const controls = animate(value, to, {
      duration: 1.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [start, to, delay, reduce, value]);

  return (
    <>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </>
  );
}

/** Circle that grows from the card centre and inverts the card on hover. */
function CenterFill() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-square w-[170%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-foreground transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100"
    />
  );
}

export function Overview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden scroll-mt-24">
      <div id="overview" className="absolute -top-24 pointer-events-none" />
      {/* Subtle grid lines bg */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="container px-4 md:px-6 max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 mb-20 max-w-3xl"
        >
          <span className="text-[#3B82F6] text-sm font-bold uppercase tracking-[0.22em] font-code">
            Overview
          </span>
          <h2 className="font-heading tracking-tighter text-4xl md:text-5xl font-bold text-foreground">
            Built different,{" "}
            <span className="text-[#3B82F6]">ship better</span>
          </h2>
          <p className="text-foreground/60 text-lg sm:text-xl font-sans leading-relaxed">
            A small, elite team with an enormous portfolio of shipped products. We combine deep technical expertise with product thinking to build software that lasts.
          </p>
        </motion.div>

        {/* Stats row */}
        <div
          className="mb-20 grid grid-cols-2 overflow-hidden rounded-none md:grid-cols-4"
          style={{
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid var(--glass-border)",
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative isolate flex cursor-default flex-col gap-1.5 overflow-hidden border-white/10 p-6 md:p-8 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0 [&:nth-child(odd)]:border-r md:border-r md:[&:nth-child(4n)]:border-r-0"
            >
              <CenterFill />
              <span className="invert-num relative z-10 text-5xl font-semibold font-display tracking-[-0.04em] text-gradient-brand tabular-nums">
                <CountUp to={stat.count} suffix={stat.suffix} start={inView} delay={0.15 + i * 0.1} />
              </span>
              <span className="relative z-10 mt-1 text-sm font-semibold text-foreground font-heading transition-colors duration-500 group-hover:text-background">
                {stat.label}
              </span>
              <span className="relative z-10 text-xs leading-relaxed text-foreground/50 font-sans transition-colors duration-500 group-hover:text-background/70">
                {stat.description}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Highlights grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative isolate cursor-default overflow-hidden rounded-none p-8 flex flex-col gap-4 transition-colors duration-500 hover:border-foreground"
              style={{
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.07), rgba(255,255,255,0.015))",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <CenterFill />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px transition-opacity duration-300 group-hover:opacity-0"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(59,130,246,0.7), transparent)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <div className="flex size-11 items-center justify-center rounded-none border border-white/10 bg-gradient-to-br from-[#3B82F6]/25 to-[#8B5CF6]/25 transition-colors duration-500 group-hover:border-transparent group-hover:from-background group-hover:to-background">
                  <h.Icon className="size-5 text-[#93B4FF] transition-colors duration-500 group-hover:text-foreground" />
                </div>
                <span className="font-heading text-sm font-medium tracking-tight text-foreground/30 transition-colors duration-500 group-hover:text-background/50">
                  0{i + 1}
                </span>
              </div>
              <h3 className="relative z-10 text-xl font-semibold font-heading tracking-[-0.02em] text-foreground transition-colors duration-500 group-hover:text-background">
                {h.title}
              </h3>
              <p className="relative z-10 text-foreground/60 text-sm leading-relaxed font-sans transition-colors duration-500 group-hover:text-background/75">
                {h.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
