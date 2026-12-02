"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Cpu,
  Radio,
  CheckCircle2,
  Sparkles,
  Globe,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import { useTheme } from "next-themes";
import { FloatingAssets } from "@/components/FloatingAsset";
import Squares from "@/components/Squares";
import { DeviceMockup, HeroStats } from "@/components/DeviceMockup";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const, delay },
  },
});

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ─── Authentic CodePhilic Ecosystem Pillars ──────────────────────────────────

const PILLARS = [
  {
    id: "saas",
    label: "SaaS & Owned Products",
    url: "codephilic.com/products",
    icon: Layers,
    accent: "#8B5CF6",
    badge: "4 Owned Platforms",
    headline: "Proprietary Digital Products & ERPs",
    summary:
      "Full-lifecycle software owned and operated by CodePhilic — engineered for high concurrency, clean UX, and long-term scale.",
    deployments: [
      {
        name: "TourizBook Platform",
        meta: "tourizbook.com · Consumer Tourism SaaS",
        status: "Live",
        color: "#A78BFA",
      },
      {
        name: "SOHH Hall & Dining Automation",
        meta: "sohh.mbstu.ac.bd · Institutional ERP",
        status: "Deployed",
        color: "#38BDF8",
      },
      {
        name: "CPSAA Alumni Ecosystem",
        meta: "cpsaa.org · Community & Directory",
        status: "Active",
        color: "#60A5FA",
      },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "MongoDB", "Express"],
    curve:
      "M0 108 C70 98 110 68 175 74 S270 36 340 44 S430 62 495 28 S565 18 600 16",
  },
  {
    id: "iot",
    label: "IoT & Institutional Systems",
    url: "transport.mbstu.ac.bd/wheels",
    icon: Radio,
    accent: "#3B82F6",
    badge: "Real-Time Telemetry",
    headline: "Connected Fleet, GPS & Mobile Ecosystems",
    summary:
      "End-to-end hardware-to-cloud tracking, native mobile apps, and fleet command centers powering daily university & organizational transit.",
    deployments: [
      {
        name: "MBSTU WHEELs Mobile & Web",
        meta: "Android · iOS · Live Vehicle GPS",
        status: "Live",
        color: "#60A5FA",
      },
      {
        name: "MBSTU Fleet Management",
        meta: "Route Analytics & Operations",
        status: "Production",
        color: "#34D399",
      },
      {
        name: "MBSTU Transport Portal",
        meta: "Schedules, Notices & Dispatch",
        status: "Production",
        color: "#38BDF8",
      },
    ],
    stack: ["Flutter", "IoT / GPS", "Node.js", "PostgreSQL", "Cloud"],
    curve:
      "M0 102 C60 84 120 92 180 58 S280 48 350 32 S450 44 510 24 S570 20 600 14",
  },
  {
    id: "ai",
    label: "AI & Automation R&D",
    url: "codephilic.com/ai-labs",
    icon: Cpu,
    accent: "#10B981",
    badge: "2 AI Products in R&D",
    headline: "Intelligent Workflows & Generative Systems",
    summary:
      "Applied machine learning and LLM-driven products designed to eliminate repetitive operations and unlock structured decision intelligence.",
    deployments: [
      {
        name: "Intelligent Workflow Engine",
        meta: "Autonomous Process & Task Automation",
        status: "In R&D",
        color: "#34D399",
      },
      {
        name: "Generative Data Co-Pilot",
        meta: "Natural-Language Enterprise Analytics",
        status: "In R&D",
        color: "#A78BFA",
      },
      {
        name: "Custom AI Integrations",
        meta: "RAG Pipelines, Agents & Smart Apps",
        status: "Available",
        color: "#60A5FA",
      },
    ],
    stack: ["Python", "LLMs", "RAG Pipelines", "TypeScript", "Vector Search"],
    curve:
      "M0 114 C80 104 130 82 195 66 S290 54 360 36 S455 26 520 20 S575 14 600 12",
  },
] as const;

const METRICS = [
  { value: "10+", label: "Shipped Systems", detail: "Web, mobile & IoT" },
  { value: "4", label: "Owned Products", detail: "Built & operated" },
  { value: "7+", label: "Organizations", detail: "Institutional scale" },
  { value: "2", label: "AI Products", detail: "Active R&D pipeline" },
];

const CAPABILITIES = [
  { icon: Globe, label: "SaaS & Web Architecture" },
  { icon: Smartphone, label: "iOS & Android Ecosystems" },
  { icon: Radio, label: "IoT & Live GPS Systems" },
  { icon: Cpu, label: "Applied AI & Automation" },
];

function EcosystemConsole() {
  const [activeTab, setActiveTab] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % PILLARS.length);
    }, 5500);
    return () => clearInterval(id);
  }, [paused]);

  const current = PILLARS[activeTab];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative mx-auto w-full max-w-5xl"
    >
      {/* Ambient SVG Gaussian-blurred halo behind glass frame */}
      <svg
        aria-hidden
        viewBox="0 0 1000 520"
        className="pointer-events-none absolute -inset-x-10 -top-14 -bottom-10 -z-10 h-[calc(100%+6rem)] w-[calc(100%+5rem)]"
        preserveAspectRatio="none"
      >
        <defs>
          <filter
            id="console-gaussian-glow"
            x="-40%"
            y="-40%"
            width="180%"
            height="180%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="72" />
          </filter>
        </defs>
        <g filter="url(#console-gaussian-glow)" opacity="0.45">
          <ellipse cx="380" cy="210" rx="260" ry="150" fill="#3B82F6" />
          <ellipse cx="620" cy="230" rx="240" ry="140" fill="#672FFC" />
        </g>
      </svg>

      {/* Outer Rim Frame (no nested backdrop-filter so inner Gaussian blur stays 100% pure) */}
      <div className="rounded-[26px] border border-foreground/[0.08] bg-foreground/[0.02] p-2 sm:p-2.5 md:rounded-[32px] dark:border-white/[0.09] dark:bg-white/[0.02]">
        {/* Pure Gaussian-Blurred Obsidian Console */}
        <div className="glass-panel relative overflow-hidden rounded-[20px] text-left md:rounded-[24px]">
          {/* Top specular edge beam */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-12 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(96,165,250,0.75), rgba(192,132,252,0.75), transparent)",
            }}
          />

          {/* Window Chrome + Interactive Pillar Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.02] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-[#FF5F56]/75" />
                <span className="size-2.5 rounded-full bg-[#FFBD2E]/75" />
                <span className="size-2.5 rounded-full bg-[#27C93F]/75" />
              </div>
              <div className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-[11px] font-mono text-white/55 sm:inline-flex">
                <ShieldCheck className="size-3 text-emerald-400" />
                <span>{current.url}</span>
              </div>
            </div>

            {/* Interactive Pillar Tabs */}
            <div
              role="tablist"
              aria-label="CodePhilic Engineering Pillars"
              className="flex flex-wrap items-center gap-1 rounded-full border border-white/[0.08] bg-black/30 p-1"
            >
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const selected = idx === activeTab;
                return (
                  <button
                    key={pillar.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveTab(idx)}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition-colors sm:text-xs ${
                      selected ? "text-white" : "text-white/50 hover:text-white/80"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="hero-console-tab"
                        className="allow-shadow absolute inset-0 rounded-full border border-white/15 bg-white/[0.10]"
                        style={{
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22)",
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <Icon
                      className="relative z-10 size-3.5"
                      style={{ color: selected ? pillar.accent : undefined }}
                    />
                    <span className="relative z-10 hidden sm:inline">
                      {pillar.label}
                    </span>
                    <span className="relative z-10 sm:hidden">
                      {pillar.id.toUpperCase()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Console Grid */}
          <div className="grid grid-cols-1 gap-5 p-4 sm:p-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
            {/* Left Column — Active Pillar Details & Shipped Systems */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/80">
                    <span
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: current.accent }}
                    />
                    {current.badge}
                  </div>
                  <h2 className="mt-3 font-heading text-lg font-semibold tracking-tight text-white sm:text-xl">
                    {current.headline}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/55 sm:text-[13px]">
                    {current.summary}
                  </p>
                </div>

                {/* Live Deployments List */}
                <div className="flex flex-col gap-2">
                  {current.deployments.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5 transition-colors hover:border-white/[0.14] hover:bg-white/[0.05]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <CheckCircle2
                          className="size-4 shrink-0"
                          style={{ color: item.color }}
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-white sm:text-[13px]">
                            {item.name}
                          </p>
                          <p className="truncate text-[11px] text-white/45">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                      <span
                        className="shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide"
                        style={{
                          backgroundColor: `${item.color}18`,
                          color: item.color,
                          border: `1px solid ${item.color}35`,
                        }}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Stack Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {current.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-white/65"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Right Column — Real Company Metrics + Telemetry Graph */}
            <div className="flex flex-col justify-between gap-3">
              <div className="grid grid-cols-2 gap-2.5">
                {METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5"
                  >
                    <p className="font-heading text-2xl font-bold tracking-tight text-white">
                      {m.value}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-white/80">
                      {m.label}
                    </p>
                    <p className="text-[10.5px] text-white/40">{m.detail}</p>
                  </div>
                ))}
              </div>

              {/* Animated Delivery & System Velocity Chart */}
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                      System Architecture &amp; Uptime
                    </p>
                    <p className="text-[11px] text-white/40">
                      Production-grade cloud &amp; edge reliability
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[10.5px] font-medium text-emerald-300">
                    <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
                    99.9% SLA
                  </span>
                </div>

                <svg
                  viewBox="0 0 600 130"
                  className="h-24 w-full sm:h-28"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="cp-hero-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={current.accent} stopOpacity="0.42" />
                      <stop offset="100%" stopColor={current.accent} stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="cp-hero-stroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="52%" stopColor="#7C4EFB" />
                      <stop offset="100%" stopColor="#41CCFB" />
                    </linearGradient>
                  </defs>
                  {/* Subtle horizontal reference lines */}
                  <line x1="0" y1="35" x2="600" y2="35" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                  <line x1="0" y1="75" x2="600" y2="75" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                  <path
                    d={`${current.curve} L600 130 L0 130 Z`}
                    fill="url(#cp-hero-area)"
                  />
                  <path
                    d={current.curve}
                    fill="none"
                    stroke="url(#cp-hero-stroke)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

const emptySubscribe = () => () => {};

export function Hero() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <section
      id="hero"
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 md:pb-24 md:pt-36"
    >
      {/* Interactive diagonal grid background with smooth bottom mask */}
      <div
        className="absolute inset-0 z-0"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)",
        }}
      >
        <Squares
          direction="diagonal"
          speed={0.4}
          squareSize={44}
          borderColor={isDark ? "rgba(255,255,255,0.04)" : "rgba(15,23,42,0.05)"}
          hoverFillColor={
            isDark ? "rgba(59,130,246,0.12)" : "rgba(59,130,246,0.10)"
          }
        />
      </div>

      <FloatingAssets />

      {/* True SVG <feGaussianBlur> Atmospheric Light Field */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <svg
          viewBox="0 0 1440 820"
          className="animate-mesh-drift absolute left-1/2 top-[-12%] h-[760px] w-[1440px] max-w-none -translate-x-1/2"
          preserveAspectRatio="xMidYMin slice"
        >
          <defs>
            <filter
              id="hero-ambient-gaussian"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur stdDeviation="95" />
            </filter>
          </defs>
          <g filter="url(#hero-ambient-gaussian)" opacity={isDark ? 0.36 : 0.24}>
            <ellipse cx="560" cy="150" rx="310" ry="180" fill="#3B82F6" />
            <ellipse cx="860" cy="170" rx="280" ry="170" fill="#672FFC" />
            <ellipse cx="720" cy="80" rx="240" ry="120" fill="#41CCFB" opacity="0.55" />
          </g>
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-background" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-4 text-center md:px-6">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09 } } }}
          className="flex w-full max-w-4xl flex-col items-center"
        >
          {/* Deep-Glass Announcement Pill */}
          <motion.button
            type="button"
            variants={fadeUp()}
            onClick={() => scrollToId("work")}
            className="glass-deep group inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-3 text-[11px] sm:py-2 sm:pl-2 sm:pr-4 sm:text-sm font-medium text-foreground/80 transition-all duration-300 hover:scale-[1.02] hover:text-foreground sm:text-[13px]"
          >
            <span
              className="allow-shadow inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-code text-xs font-bold uppercase tracking-[0.16em] text-white sm:px-5 sm:text-sm"
              style={{
                background:
                  "linear-gradient(105deg, #2563EB 0%, #672FFC 60%, #9333EA 100%)",
                boxShadow: "0 0 32px -2px rgba(103,47,252,0.85), inset 0 1px 0 rgba(255,255,255,0.3)",
              }}
            >
              <Sparkles className="size-3.5 sm:size-4" />
              CodePhilic Limited
            </span>
            <span className="hidden truncate sm:inline">
              Engineering SaaS, AI &amp; Mission-Critical Systems
            </span>
            <ArrowUpRight className="size-3.5 shrink-0 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </motion.button>

          {/* Display Headline */}
          <motion.h1
            variants={fadeUp(0.04)}
            className="mt-5 text-balance font-display text-[clamp(2rem,8.5vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-foreground"
          >
            We Architect Imagination
            <span className="mt-1 block whitespace-nowrap pb-1 text-[clamp(1.05rem,5.3vw,2.4rem)] font-medium tracking-[-0.035em] text-gradient-brand">
              Software for the Next Generation
            </span>
          </motion.h1>

          {/* Value Proposition Subtitle */}
          <motion.p
            variants={fadeUp(0.08)}
            className="mx-auto mt-4 max-w-xl text-balance text-sm leading-relaxed text-foreground/65 sm:text-base"
          >
            CodePhilic builds scalable proprietary SaaS and AI products while
            partnering with institutions and enterprises to engineer reliable,
            high-impact digital systems.
          </motion.p>

          {/* Primary & Secondary CTAs (High-Contrast in Dark & Light Modes) */}
          <motion.div
            variants={fadeUp(0.12)}
            className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <button
              type="button"
              onClick={() => scrollToId("work")}
              className="allow-shadow group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#090D1A] px-7 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.025] active:scale-[0.98] sm:w-auto dark:bg-white dark:text-[#080B16]"
              style={{
                boxShadow: isDark
                  ? "0 0 42px -6px rgba(99,102,241,0.55), 0 10px 28px -8px rgba(0,0,0,0.5)"
                  : "0 14px 34px -8px rgba(37,99,235,0.40), 0 4px 12px rgba(15,23,42,0.18)",
              }}
            >
              Explore Products &amp; Work
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="glass-deep inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold text-foreground transition-all duration-200 hover:scale-[1.02] hover:bg-foreground/[0.06] active:scale-[0.98] sm:w-auto dark:hover:bg-white/[0.09]"
            >
              Start a Conversation
            </button>
          </motion.div>

          {/* Completed-work summary, visible at first glance */}
          <motion.div variants={fadeUp(0.16)} className="mt-8 w-full sm:mt-10">
            <HeroStats />
          </motion.div>
        </motion.div>

        {/* Interactive Deep-Glass Ecosystem Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.38 }}
          className="mt-10 w-full md:mt-14"
        >
          <DeviceMockup />
        </motion.div>
      </div>
    </section>
  );
}
