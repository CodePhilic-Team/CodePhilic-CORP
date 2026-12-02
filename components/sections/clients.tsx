"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const clients = [
  {
    name: "CPS Alumni Association",
    industry: "Education",
    initials: "CPS",
    accent: "#3B82F6",
    description: "Alumni network for CPS department at MBSTU",
  },
  {
    name: "MBSTU Wheels Website",
    industry: "Transportation",
    initials: "MW",
    accent: "#8B5CF6",
    description: "Real-time GPS tracking for MBSTU transport",
  },
  {
    name: "MBSTU Wheels Mobile App",
    industry: "Wheels",
    initials: "MW",
    accent: "#10B981",
    description: "Mobile GPS tracking for university transport",
  },
  {
    name: "MBSTU Transport Website",
    industry: "Transportation",
    initials: "MW",
    accent: "#F59E0B",
    description: "Official website for MBSTU transport schedules and news",
  },
  {
    name: "TourizBook",
    industry: "Tourism",
    initials: "TB",
    accent: "#F43F5E",
    description: "Comprehensive tourism website for local attractions",
  },
  {
    name: "MBSTU Fleet Management",
    industry: "Logistics",
    initials: "MFM",
    accent: "#06B6D4",
    description: "Fleet management solution for MBSTU transportation",
  },
  {
    name: "SOHH Automation System",
    industry: "Hall Management",
    initials: "SOHH",
    accent: "#EAB308",
    description: "Comprehensive hall and dining automation system for MBSTU",
  },
  {
    name: "Infotix",
    industry: "Web Platform",
    initials: "IX",
    accent: "#A855F7",
    description: "Digital platform developed by CodePhilic",
  },
  {
    name: "Bitanics",
    industry: "Web Platform",
    initials: "BT",
    accent: "#14B8A6",
    description: "Digital platform developed by CodePhilic",
  },
  {
    name: "Labour Justice Fellowship",
    industry: "Under Development",
    initials: "LJF",
    accent: "#F97316",
    description: "Digital platform for fellowship work, launching soon",
  },
];

const ORBS = [
  {
    size: 640,
    pos: { top: "-12%", left: "-8%" },
    color: "59,130,246",
    a: [0.28, 0.06],
    blur: 48,
    anim: { x: ["-2%", "7%", "-2%"], y: ["0%", "6%", "0%"] },
    duration: 22,
    delay: 0,
  },
  {
    size: 520,
    pos: { top: "25%", right: "-10%" },
    color: "139,92,246",
    a: [0.24, 0.05],
    blur: 52,
    anim: { x: ["0%", "-9%", "0%"], y: ["0%", "7%", "0%"] },
    duration: 26,
    delay: 5,
  },
  {
    size: 420,
    pos: { bottom: "0%", left: "15%" },
    color: "6,182,212",
    a: [0.18, 0.04],
    blur: 44,
    anim: { x: ["0%", "6%", "0%"], y: ["0%", "-8%", "0%"] },
    duration: 19,
    delay: 10,
  },
  {
    size: 340,
    pos: { bottom: "10%", right: "12%" },
    color: "244,63,94",
    a: [0.16, 0.04],
    blur: 38,
    anim: { x: ["0%", "-6%", "0%"], y: ["0%", "5%", "0%"] },
    duration: 24,
    delay: 15,
  },
];

/** One scrolling plate. Rounded, glowing — deliberately unlike the sharp panels elsewhere. */
function Plate({ client, index }: { client: (typeof clients)[number]; index: number }) {
  return (
    <div className="shrink-0 pr-5">
      <div
        className="allow-shadow group relative flex h-full min-h-[250px] w-[300px] flex-col cursor-default overflow-hidden rounded-[28px] p-6 transition-all duration-500 hover:-translate-y-2 sm:w-[340px]"
        style={
          {
            "--a": client.accent,
            background:
              "linear-gradient(160deg, color-mix(in srgb, var(--a) 16%, transparent), rgba(255,255,255,0.035) 65%)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          } as CSSProperties
        }
      >
        {/* glow that floods in from the bottom on hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-16 left-1/2 h-40 w-[120%] -translate-x-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
          style={{ background: client.accent }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <div
            className="flex size-12 items-center justify-center rounded-full font-heading text-xs font-bold tracking-wide"
            style={{
              color: client.accent,
              background: `${client.accent}26`,
            }}
          >
            {client.initials}
          </div>
          <span
            className="rounded-full px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-widest"
            style={{
              color: client.accent,
              background: `${client.accent}1F`,
            }}
          >
            {client.industry}
          </span>
        </div>

        <div className="relative z-10 mt-8 flex flex-col gap-2">
          <h3 className="font-heading text-lg font-semibold tracking-[-0.02em] text-foreground">
            {client.name}
          </h3>
          <p className="font-sans text-sm leading-snug text-foreground/60">
            {client.description}
          </p>
        </div>

        <span className="relative z-10 mt-auto block pt-6 font-mono text-[11px] text-foreground/30">
          {String(index + 1).padStart(2, "0")} / {String(clients.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

/** Seamless looping row: the set is rendered twice and shifted by -50%. */
function MarqueeRow({
  items,
  reverse = false,
  seconds,
}: {
  items: typeof clients;
  reverse?: boolean;
  seconds: number;
}) {
  return (
    <div
      className="group/row overflow-hidden py-3"
      style={{
        maskImage: "linear-gradient(90deg, transparent, black 9%, black 91%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, black 9%, black 91%, transparent)",
      }}
    >
      <div
        className={`flex w-max motion-reduce:animate-none group-hover/row:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
        style={{ animationDuration: `${seconds}s` }}
      >
        {[...items, ...items].map((client, i) => (
          <Plate key={`${client.name}-${i}`} client={client} index={clients.indexOf(client)} />
        ))}
      </div>
    </div>
  );
}

export function Clients() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const goToWork = () =>
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section id="clients" className="py-24 md:py-36 relative overflow-hidden scroll-mt-24">
      {/* Animated floating orb background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {ORBS.map((o, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: o.size,
              height: o.size,
              ...o.pos,
              background: `radial-gradient(ellipse, rgba(${o.color},${o.a[0]}) 0%, rgba(${o.color},${o.a[1]}) 55%, transparent 75%)`,
              filter: `blur(${o.blur}px)`,
            }}
            animate={o.anim}
            transition={{
              duration: o.duration,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
              delay: o.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="container mx-auto mb-14 flex max-w-3xl flex-col gap-4 px-4 text-center md:px-6"
        >
          <span className="text-[#3B82F6] text-sm font-bold uppercase tracking-[0.22em] font-code">
            Portfolio
          </span>
          <h2 className="font-heading tracking-tighter text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
            Our Work &{" "}
            <span className="inline-block text-gradient-brand">Solutions</span>
          </h2>
          <p className="text-foreground/55 text-lg sm:text-xl font-sans leading-relaxed">
            From institutional platforms and digital products to custom software systems, we build technology that solves real-world problems across education, transportation, tourism, hall management, and digital operations.
          </p>
        </motion.div>

        {/* One borderless row — hover it to pause */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <MarqueeRow items={clients} seconds={50} />
        </motion.div>

        <div className="container mx-auto mt-10 flex justify-center px-4 md:px-6">
          <button
            type="button"
            onClick={goToWork}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 font-sans text-sm font-semibold text-foreground backdrop-blur-xl transition-colors hover:border-white/30 hover:bg-white/[0.12]"
          >
            See the full portfolio
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Built for Real-World Needs — set as a large typographic statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="container mx-auto mt-24 flex max-w-5xl flex-col items-center gap-6 px-4 text-center md:mt-32 md:px-6"
        >
          <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.22em] text-gradient-brand">
            Built for Real-World Needs
          </h3>
          <p className="font-heading text-2xl font-medium leading-[1.25] tracking-[-0.025em] text-foreground/40 md:text-4xl">
            Our systems are designed around practical operational challenges — from{" "}
            <span className="text-foreground">transportation and institutional management</span> to{" "}
            <span className="text-foreground">alumni engagement and digital platforms</span>. We focus on building technology that is{" "}
            <span className="text-gradient-brand">useful, reliable and ready for real-world deployment</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
