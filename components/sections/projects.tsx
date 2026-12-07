"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type CategoryKey = "products" | "technology" | "client" | "ai";

type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  cat: CategoryKey;
  link: string;
};

const CATEGORIES: {
  key: CategoryKey;
  label: string;
  short: string;
  accent: string;
  heading: string;
  blurb?: string;
}[] = [
  {
    key: "products",
    label: "CodePhilic Products",
    short: "Product",
    accent: "#8B5CF6",
    heading: "Our own software products, owned and operated by CodePhilic.",
  },
  {
    key: "technology",
    label: "Technology & Deployments",
    short: "Technology",
    accent: "#06B6D4",
    heading:
      "Reusable technology and software modules developed by CodePhilic and deployed for real-world institutional use.",
  },
  {
    key: "client",
    label: "Client & Institutional",
    short: "Client",
    accent: "#3B82F6",
    heading:
      "Digital systems designed and developed by CodePhilic for organizations, institutions and businesses.",
  },
  {
    key: "ai",
    label: "AI Products",
    short: "AI",
    accent: "#10B981",
    heading:
      "CodePhilic is currently developing a portfolio of AI-powered products designed to solve practical problems through intelligent automation, generative AI and machine learning.",
    blurb:
      "Our AI products are currently in active development and will be introduced as they reach product readiness.",
  },
];

const RAW_PROJECTS: Project[] = [
  {
    cat: "products",
    title: "TourizBook",
    category: "CODEPHILIC PRODUCT · LIVE",
    description:
      "A tourism-focused digital platform developed and owned by CodePhilic, designed to provide a modern experience for discovering destinations, attractions and travel-related services.",
    tags: ["Next.js", "TypeScript", "Express"],
    link: "https://tourizbook.com/",
  },
  {
    cat: "technology",
    title: "SOHH — Shahid Osman Hadi Hall Automation System",
    category: "CODEPHILIC-OWNED TECHNOLOGY · DEPLOYED AT SOHH / MBSTU",
    description:
      "A comprehensive hall management and dining automation system developed by CodePhilic for Shahid Osman Hadi Hall at Mawlana Bhashani Science and Technology University (MBSTU).",
    tags: ["Next.js", "Express", "TypeScript", "MongoDB"],
    link: "https://sohh.mbstu.ac.bd/",
  },
  {
    cat: "technology",
    title: "MBSTU WHEELs Platform",
    category: "CODEPHILIC-OWNED TECHNOLOGY · DEPLOYED FOR MBSTU",
    description:
      "A transportation technology platform developed by CodePhilic and deployed for MBSTU, supporting real-time vehicle tracking and digital transportation services.",
    tags: ["IoT", "GPS", "Real-time Tracking", "Cloud"],
    link: "https://transport.mbstu.ac.bd/MBSTU-Wheels/SignIn",
  },
  {
    cat: "technology",
    title: "CPSAA Alumni Platform",
    category: "CODEPHILIC TECHNOLOGY · UNDER CONSTRUCTION",
    description:
      "An alumni platform currently under construction for the CPS Alumni Association, being developed as a commitment to support alumni engagement and digital operations.",
    tags: ["Next.js", "Express", "TypeScript"],
    link: "https://www.cpsaa.org/",
  },
  {
    cat: "client",
    title: "MBSTU WHEELs Mobile App",
    category: "INSTITUTIONAL SOLUTION · DEVELOPED BY CODEPHILIC",
    description:
      "Official mobile application supporting MBSTU transportation services and real-time vehicle tracking.",
    tags: ["Android", "iOS", "Flutter", "GPS"],
    link: "https://play.google.com/store/search?q=mbstu+wheels&c=apps&hl=bn",
  },
  {
    cat: "client",
    title: "MBSTU WHEELs Web App",
    category: "INSTITUTIONAL SOLUTION · DEVELOPED BY CODEPHILIC",
    description:
      "Web-based transportation platform supporting live vehicle tracking, routes and transportation operations.",
    tags: ["Next.js", "Express", "TypeScript", "PostgreSQL"],
    link: "https://transport.mbstu.ac.bd/MBSTU-Wheels/SignIn",
  },
  {
    cat: "client",
    title: "MBSTU Transport Website",
    category: "INSTITUTIONAL SOLUTION · DEVELOPED BY CODEPHILIC",
    description:
      "Official digital platform for MBSTU transportation information, schedules, routes and updates.",
    tags: ["Next.js", "Express", "TypeScript", "TailwindCSS"],
    link: "https://transport.mbstu.ac.bd/",
  },
  {
    cat: "client",
    title: "CPS Department Alumni Website",
    category: "INSTITUTIONAL SOLUTION · DEVELOPED BY CODEPHILIC",
    description:
      "Digital alumni platform for the Department of Computer Science and Engineering at MBSTU, supporting alumni information, communication and community engagement.",
    tags: ["Next.js", "TypeScript", "Express"],
    link: "https://www.cpsaa.org/",
  },
  {
    cat: "client",
    title: "MBSTU Fleet Management",
    category: "INSTITUTIONAL SOLUTION · DEVELOPED BY CODEPHILIC",
    description:
      "Fleet management technology developed to support MBSTU transportation operations and vehicle management.",
    tags: ["Next.js", "Express", "TypeScript", "Analytics"],
    link: "https://transport.mbstu.ac.bd/",
  },
  {
    cat: "client",
    title: "Infotix",
    category: "CLIENT PROJECT · DEVELOPED BY CODEPHILIC",
    description:
      "Digital platform designed and developed by CodePhilic.",
    tags: ["Web Platform"],
    link: "https://infotix.com/",
  },
  {
    cat: "client",
    title: "Bitanics",
    category: "CLIENT PROJECT · DEVELOPED BY CODEPHILIC",
    description:
      "Digital platform designed and developed by CodePhilic.",
    tags: ["Web Platform"],
    link: "https://bitanics.com/",
  },
  {
    cat: "client",
    title: "Labour Justice Fellowship",
    category: "CLIENT PROJECT · UNDER DEVELOPMENT",
    description:
      "Digital platform for Labour Justice Fellowship, currently under development by CodePhilic. Domain launching soon.",
    tags: ["Web Platform"],
    link: "#",
  },
  {
    cat: "ai",
    title: "AI Product — Coming Soon",
    category: "Intelligent Workflow & Automation",
    description:
      "An AI-powered product being developed to automate complex digital workflows, reduce repetitive tasks and help users make faster, data-informed decisions.",
    tags: ["AI", "Machine Learning", "Python", "Private Development"],
    link: "#",
  },
  {
    cat: "ai",
    title: "AI Product — Coming Soon",
    category: "Generative AI & Intelligent Data",
    description:
      "A next-generation generative AI product under development, focused on intelligent interaction with data and scalable AI-powered workflows.",
    tags: ["Generative AI", "LLMs", "Python", "Private Development"],
    link: "#",
  },
];

const PROJECTS = RAW_PROJECTS.map((p, i) => ({ ...p, id: i }));

type IndexedProject = (typeof PROJECTS)[number];

const catOf = (key: CategoryKey) => CATEGORIES.find((c) => c.key === key)!;

function hostOf(link: string) {
  try {
    return new URL(link).host;
  } catch {
    return null;
  }
}

/** Generated abstract visual, tinted by the project's accent colour. */
function ProjectVisual({ accent, id }: { accent: string; id: number }) {
  const n = String(id + 1).padStart(2, "0");
  return (
    <div className="relative h-44 w-full overflow-hidden border-b border-foreground/10 sm:h-56">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(70% 90% at 78% 20%, ${accent}55, transparent 65%), radial-gradient(60% 80% at 10% 100%, ${accent}33, transparent 70%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 80% 90% at 70% 30%, black 10%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 90% at 70% 30%, black 10%, transparent 75%)",
        }}
      />
      <svg
        aria-hidden
        viewBox="0 0 400 220"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMaxYMid slice"
      >
        {[40, 75, 110, 150].map((r, i) => (
          <circle
            key={r}
            cx="300"
            cy="70"
            r={r}
            fill="none"
            stroke={accent}
            strokeOpacity={0.5 - i * 0.1}
            strokeWidth="1"
            strokeDasharray={i % 2 ? "3 6" : undefined}
          />
        ))}
        <circle cx="300" cy="70" r="4" fill={accent} />
      </svg>
      <span
        className="absolute -bottom-4 left-4 select-none font-heading text-[7rem] font-semibold leading-none tracking-[-0.06em] sm:text-[9rem]"
        style={{
          color: "transparent",
          WebkitTextStroke: `1px ${accent}88`,
        }}
      >
        {n}
      </span>
    </div>
  );
}

function PreviewPanel({ project }: { project: IndexedProject }) {
  const cat = catOf(project.cat);
  const host = hostOf(project.link);
  const isLive = project.link !== "#";

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="border border-foreground/10 bg-card/85 backdrop-blur-xl"
    >
      {/* browser chrome */}
      <div className="flex items-center gap-3 border-b border-foreground/10 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
          <span className="size-2.5 rounded-full bg-foreground/15" />
        </div>
        <div className="mx-auto min-w-0 truncate border border-foreground/10 bg-foreground/[0.05] px-3 py-0.5 font-mono text-[11px] text-foreground/65">
          {host ?? "in private development"}
        </div>
        <span
          className="hidden shrink-0 text-[10px] font-semibold uppercase tracking-widest sm:block"
          style={{ color: cat.accent }}
        >
          {cat.short}
        </span>
      </div>

      <ProjectVisual accent={cat.accent} id={project.id} />

      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <div className="flex flex-col gap-2">
          <span
            className="font-heading text-[11px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: cat.accent }}
          >
            {project.category}
          </span>
          <h3 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
            {project.title}
          </h3>
        </div>

        <p className="font-sans text-sm leading-relaxed text-foreground/75 sm:text-[15px]">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 font-sans text-xs font-medium"
              style={{
                background: `${cat.accent}15`,
                color: cat.accent,
                border: `1px solid ${cat.accent}35`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-1 flex items-center justify-between gap-4 border-t border-foreground/10 pt-5">
          {isLive ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group/cta inline-flex items-center gap-2 bg-foreground px-5 py-2.5 font-sans text-sm font-semibold text-background transition-opacity hover:opacity-85"
            >
              Visit project
              <ArrowUpRight className="size-4 transition-transform group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 border border-foreground/15 px-5 py-2.5 font-sans text-sm font-medium text-foreground/75">
              <span className="relative flex size-2">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                  style={{ background: cat.accent }}
                />
                <span
                  className="relative inline-flex size-2 rounded-full"
                  style={{ background: cat.accent }}
                />
              </span>
              In private development
            </span>
          )}
          {project.cat === "ai" && (
            <span className="hidden text-right font-sans text-xs text-foreground/60 md:block">
              More details will be announced as these products move toward
              public release.
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [filter, setFilter] = useState<"all" | CategoryKey>("all");
  const [activeId, setActiveId] = useState(0);

  const list = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter)),
    [filter],
  );
  const active = list.find((p) => p.id === activeId) ?? list[0];
  const activeCat = filter === "all" ? null : catOf(filter);

  return (
    <section id="work" className="relative scroll-mt-24 overflow-clip py-24 md:py-32">
      <div id="projects" className="pointer-events-none absolute -top-24" />

      {/* ambient glow follows the active project's colour */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[20%] h-[520px] w-[520px] rounded-full opacity-30 blur-3xl transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, ${catOf(active.cat).accent}66, transparent 65%)`,
        }}
      />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 md:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex max-w-3xl flex-col gap-4"
        >
          <span className="font-code text-xs font-bold uppercase tracking-[0.22em] text-[#3B82F6]">
            Work
          </span>
          <h2 className="font-heading text-4xl font-bold tracking-tighter text-foreground md:text-5xl">
            Products, platforms &amp;{" "}
            <span className="text-gradient-brand">systems we ship</span>
          </h2>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {[
            { key: "all" as const, label: "All", accent: "#3B82F6", count: PROJECTS.length },
            ...CATEGORIES.map((c) => ({
              key: c.key,
              label: c.label,
              accent: c.accent,
              count: PROJECTS.filter((p) => p.cat === c.key).length,
            })),
          ].map((tab) => {
            const selected = filter === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setFilter(tab.key);
                  const first =
                    tab.key === "all"
                      ? PROJECTS[0]
                      : PROJECTS.find((p) => p.cat === tab.key)!;
                  setActiveId(first.id);
                }}
                className="inline-flex items-center gap-2 border px-4 py-2 font-sans text-[13px] font-medium transition-colors duration-300"
                style={{
                  borderColor: selected ? tab.accent : "color-mix(in srgb, var(--foreground) 18%, transparent)",
                  background: selected ? `${tab.accent}1F` : "color-mix(in srgb, var(--foreground) 4%, transparent)",
                  color: selected ? "var(--foreground)" : "color-mix(in srgb, var(--foreground) 78%, transparent)",
                }}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ background: tab.accent }}
                />
                {tab.label}
                <span className="font-mono text-[11px] opacity-50">{tab.count}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Category blurb */}
        <div className="mb-10 min-h-[3.5rem] max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.p
              key={filter}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="font-sans text-base leading-relaxed text-foreground/75 md:text-lg"
            >
              {activeCat
                ? activeCat.heading
                : "Everything CodePhilic has built and is building — our own products, deployed technology, institutional solutions and AI in development."}
              {activeCat?.blurb && (
                <span className="mt-2 block text-sm text-foreground/65">{activeCat.blurb}</span>
              )}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Index + preview */}
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10 lg:gap-14">
          {/* Index list */}
          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            // its own scroll area, so the page doesn't have to travel through every row
            className="max-h-[420px] overflow-y-auto border-y border-foreground/10 [scrollbar-color:color-mix(in_srgb,var(--foreground)_28%,transparent)_transparent] [scrollbar-width:thin] md:max-h-[620px]"
          >
            {list.map((p) => {
              const cat = catOf(p.cat);
              const isActive = p.id === active.id;
              return (
                <li key={p.id} className="border-b border-foreground/10 last:border-b-0">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(p.id)}
                    onFocus={() => setActiveId(p.id)}
                    onClick={() => {
                      setActiveId(p.id);
                      // phones: the preview sits above the list, bring it into view
                      if (window.innerWidth < 768) {
                        previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    aria-pressed={isActive}
                    className="group relative flex w-full items-center gap-4 py-5 pl-5 pr-3 text-left transition-colors duration-300 sm:gap-5 sm:pl-6"
                    style={{
                      background: isActive ? "color-mix(in srgb, var(--foreground) 7%, transparent)" : "transparent",
                    }}
                  >
                    {/* accent bar */}
                    <span
                      aria-hidden
                      className="absolute left-0 top-0 h-full w-[3px] origin-top transition-transform duration-500"
                      style={{
                        background: cat.accent,
                        transform: isActive ? "scaleY(1)" : "scaleY(0)",
                      }}
                    />
                    <span
                      className="w-7 shrink-0 font-mono text-xs transition-colors duration-300"
                      style={{ color: isActive ? cat.accent : "color-mix(in srgb, var(--foreground) 55%, transparent)" }}
                    >
                      {String(p.id + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className="block truncate font-heading text-base font-semibold tracking-[-0.015em] transition-colors duration-300 sm:text-lg"
                        style={{
                          color: isActive ? "var(--foreground)" : "color-mix(in srgb, var(--foreground) 80%, transparent)",
                        }}
                      >
                        {p.title}
                      </span>
                      <span className="mt-0.5 flex items-center gap-2 font-sans text-[11px] uppercase tracking-wider text-foreground/60">
                        <span
                          className="size-1.5 rounded-full"
                          style={{ background: cat.accent }}
                        />
                        {cat.short}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-4 shrink-0 transition-all duration-300"
                      style={{
                        color: cat.accent,
                        opacity: isActive ? 1 : 0,
                        transform: isActive ? "translate(0,0)" : "translate(-6px,6px)",
                      }}
                    />
                  </button>
                </li>
              );
            })}
          </motion.ul>

          {/* Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            ref={previewRef}
            className="order-first scroll-mt-24 md:sticky md:top-28 md:order-none"
          >
            <AnimatePresence mode="wait">
              <PreviewPanel key={active.id} project={active} />
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
