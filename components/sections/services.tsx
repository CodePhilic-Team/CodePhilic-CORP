"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Globe, Smartphone, Radio, MapPin, BrainCircuit, Layers } from "lucide-react";
import DotGrid from "@/components/ui/dotgrid";

const services = [
  {
    title: "Web Architecture & Generic Products",
    short: "Web Architecture",
    description:
      "High-performance web applications built with modern frameworks. Scalable, accessible, and ultra-fast digital experiences.",
    icon: Globe,
    accent: "#3B82F6",
  },
  {
    title: "Mobile Ecosystems",
    short: "Mobile Ecosystems",
    description:
      "Native-feeling iOS and Android applications. Engaging transitions, offline-first capabilities, and perfect form factors.",
    icon: Smartphone,
    accent: "#8B5CF6",
  },
  {
    title: "IoT Solutions",
    short: "IoT Solutions",
    description:
      "End-to-end IoT platforms, device integration, and real-time data analytics for smart environments and industries.",
    icon: Radio,
    accent: "#06B6D4",
  },
  {
    title: "GPS Tracking Systems",
    short: "GPS Tracking",
    description:
      "Custom GPS tracker solutions for fleet management, asset tracking, and personal safety with live location and analytics.",
    icon: MapPin,
    accent: "#10B981",
  },
  {
    title: "AI-Based Web & App Solutions",
    short: "AI Solutions",
    description:
      "AI-powered websites and mobile apps: chatbots, recommendation engines, and automation for smarter user experiences.",
    icon: BrainCircuit,
    accent: "#F43F5E",
  },
  {
    title: "SaaS & LMS Platforms",
    short: "SaaS & LMS",
    description:
      "Custom SaaS products and Learning Management Systems (LMS) for education, business, and productivity—scalable, secure, and feature-rich.",
    icon: Layers,
    accent: "#F59E0B",
  },
];

/** How long each strip stays open before the next one takes over. */
const AUTOPLAY_MS = 5000;

// ─── Services section ─────────────────────────────────────────────────────────
// Expanding capability strips. They open one after another on a timer; hovering
// (or tapping) takes over and pauses the cycle.

export function Services() {
  const stripsRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stripsRef, { margin: "-15% 0px -15% 0px" });
  const reduceMotion = useReducedMotion();

  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);

  const paused = hovering || !inView;
  const next = () => setActive((a) => (a + 1) % services.length);

  return (
    <section id="services" className="py-24 md:py-32 relative overflow-hidden scroll-mt-24">
      {/* Quieter dot field, faded out at the edges so it never fights the copy */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 45%, black 25%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 45%, black 25%, transparent 80%)",
        }}
      >
        <DotGrid
          dotSize={6}
          gap={30}
          proximity={150}
          activeColor="#3B82F6"
          baseColor="rgba(148,163,184,0.10)"
        />
      </div>

      <div className="container px-4 md:px-6 max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-4 md:mb-14">
          <span className="font-code text-xs font-bold uppercase tracking-[0.22em] text-[#3B82F6]">
            Services
          </span>
          <h2 className="font-heading text-4xl font-bold tracking-tighter text-foreground md:text-5xl">
            Engineering <span className="text-gradient-brand">Excellence</span>
          </h2>
        </div>

        {/* Expanding strips */}
        <motion.div
          ref={stripsRef}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-3 md:h-[500px] md:flex-row"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {services.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === active;
            return (
              <div
                key={s.title}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`relative isolate cursor-pointer overflow-hidden rounded-[28px] border transition-all duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                  isActive
                    ? "h-[250px] md:h-auto md:flex-[6]"
                    : "h-[84px] md:h-auto md:flex-[1]"
                }`}
                style={{
                  borderColor: isActive ? `${s.accent}66` : "rgba(255,255,255,0.10)",
                  background: `linear-gradient(165deg, ${s.accent}${isActive ? "30" : "14"}, ${s.accent}08 55%, rgba(255,255,255,0.02))`,
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                }}
              >
                {/* accent glow that blooms when open */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-24 -right-24 z-0 size-72 rounded-full blur-3xl transition-opacity duration-700"
                  style={{
                    background: s.accent,
                    opacity: isActive ? 0.35 : 0,
                  }}
                />

                {/* Autoplay progress: when it finishes, the next strip opens. Pausing
                    freezes it mid-way, so the cycle resumes exactly where it stopped. */}
                {isActive && !reduceMotion && (
                  <span
                    key={`${i}-bar`}
                    aria-hidden
                    onAnimationEnd={next}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] origin-left"
                    style={{
                      background: s.accent,
                      animation: `stripProgress ${AUTOPLAY_MS}ms linear forwards`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                )}

                {/* Collapsed layer (desktop): icon + vertical title */}
                <div
                  className={`absolute inset-0 z-10 hidden flex-col items-center justify-between py-7 transition-opacity duration-300 md:flex ${
                    isActive ? "pointer-events-none opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  <div
                    className="flex size-11 items-center justify-center rounded-2xl"
                    style={{ background: `${s.accent}26`, border: `1px solid ${s.accent}44` }}
                  >
                    <Icon className="size-5" style={{ color: s.accent }} />
                  </div>
                  <span className="font-heading text-[15px] font-semibold tracking-tight text-foreground/70 [text-orientation:mixed] [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                    {s.short}
                  </span>
                  <span className="font-mono text-xs text-foreground/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Expanded layer (always visible on phones, as the row header) */}
                <div
                  className={`relative z-10 flex flex-col gap-5 p-6 transition-opacity duration-500 md:absolute md:inset-0 md:justify-between md:p-9 ${
                    isActive
                      ? "md:opacity-100 md:delay-300"
                      : "md:pointer-events-none md:opacity-0"
                  }`}
                >
                  <div className="flex items-center gap-4 md:items-start md:justify-between">
                    <div
                      className="flex size-12 shrink-0 items-center justify-center rounded-2xl md:size-14"
                      style={{ background: `${s.accent}2E`, border: `1px solid ${s.accent}55` }}
                    >
                      <Icon className="size-6" style={{ color: s.accent }} />
                    </div>
                    <span className="font-heading text-lg font-semibold tracking-[-0.02em] text-foreground md:hidden">
                      {s.short}
                    </span>
                    <span
                      className="ml-auto hidden font-mono text-sm md:block"
                      style={{ color: s.accent }}
                    >
                      {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-col gap-3 md:w-[430px] md:max-w-full">
                    <h3 className="hidden font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground md:block lg:text-4xl">
                      {s.title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-foreground/65 md:text-[15px]">
                      {s.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Section description — now below the strips, beside the progress dots */}
        <div className="mt-10 flex flex-col gap-8 md:mt-12 md:flex-row md:items-start md:justify-between md:gap-16">
          <p className="max-w-3xl font-sans text-lg leading-relaxed text-foreground/60 sm:text-xl">
            We combine product thinking with strong engineering to build reliable, scalable and practical technology. From product architecture and design systems to APIs, cloud infrastructure and AI, our engineering capabilities span the modern software stack.
          </p>

          <div className="flex shrink-0 items-center gap-2 md:pt-3" role="tablist" aria-label="Choose a service">
            {services.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={s.short}
                onClick={() => setActive(i)}
                className="h-1.5 rounded-full transition-all duration-500"
                style={{
                  width: i === active ? 36 : 12,
                  background: i === active ? s.accent : "rgba(255,255,255,0.18)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
