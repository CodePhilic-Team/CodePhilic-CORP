"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const emptySubscribe = () => () => {};

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 280) {
        setActive("");
      }
    };
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = NAV_LINKS.map(
      (l) => document.querySelector(l.href) as HTMLElement | null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 280) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((el) => el && observer.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    setActive(href);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      setMobileOpen(false);
      setActive("");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const glassSurface = scrolled ? "glass-deep-scrolled" : "glass-deep";

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 px-4 transition-all duration-300 md:px-6 ${
        scrolled ? "pt-2.5 md:pt-3" : "pt-4 md:pt-5"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3">
        {/* Capsule 1 — Brand Identity (Gaussian Blur Glass) */}
        <Link
          href="/"
          onClick={handleLogoClick}
          aria-label="CodePhilic Limited home"
          className={`${glassSurface} pointer-events-auto group flex h-12 shrink-0 items-center gap-2.5 rounded-full pl-3 pr-4 transition-colors duration-300`}
        >
          <span className="relative flex size-7 items-center justify-center">
            <Image
              src="/logo/CodePhilic_logo_vector.svg"
              alt="CodePhilic Logo"
              width={28}
              height={31}
              priority
              unoptimized
              className="h-7 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <span className="font-heading text-[14px] font-bold tracking-[0.02em] text-foreground sm:text-[15px]">
            CODEPHILIC <span className="font-medium text-foreground/60">Limited</span>
          </span>
        </Link>

        {/* Capsule 2 — Primary Navigation Links (Deep Blur Glass) */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHovered(null)}
          className={`${glassSurface} pointer-events-auto relative hidden h-12 items-center gap-0.5 rounded-full p-1.5 transition-all duration-300 md:flex`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            const isHovered = hovered === link.href;
            return (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNav(link.href)}
                onMouseEnter={() => setHovered(link.href)}
                className={`relative rounded-full px-4 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                  isActive
                    ? "text-white"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {/* Liquid glass hover highlight */}
                {isHovered && !isActive && (
                  <motion.span
                    layoutId="nav-hover-glass"
                    className="absolute inset-0 rounded-full border border-foreground/[0.06] bg-foreground/[0.06] dark:border-white/[0.10] dark:bg-white/[0.08]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}

                {/* Active gradient pill */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="allow-shadow absolute inset-0 rounded-full"
                    style={{
                      background:
                        "linear-gradient(105deg, #3B82F6 0%, #672FFC 60%, #8B5CF6 100%)",
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.35), 0 4px 16px -2px rgba(99,102,241,0.55)",
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}

                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Capsule 3 — Theme & Primary Action (Deep Glass) */}
        <div
          className={`${glassSurface} pointer-events-auto flex h-12 shrink-0 items-center gap-1.5 rounded-full p-1.5 transition-all duration-300`}
        >
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="inline-flex size-9 items-center justify-center rounded-full text-foreground/65 transition-colors hover:bg-foreground/[0.08] hover:text-foreground dark:hover:bg-white/[0.10]"
            aria-label="Toggle color theme"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )
            ) : (
              <span className="size-4" />
            )}
          </button>

          <span
            aria-hidden
            className="hidden h-4 w-px bg-foreground/10 sm:block dark:bg-white/15"
          />

          <button
            type="button"
            onClick={() => handleNav("#contact")}
            className="allow-shadow group hidden h-9 items-center justify-center gap-1.5 rounded-full px-4 text-[13px] font-semibold tracking-[-0.01em] text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98] sm:inline-flex"
            style={{
              background:
                "linear-gradient(105deg, #2563EB 0%, #672FFC 58%, #9333EA 100%)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.32), 0 6px 22px -4px rgba(99,102,241,0.55)",
            }}
          >
            Book a Call
            <ArrowUpRight className="size-3.5 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full text-foreground/75 transition-colors hover:bg-foreground/[0.08] hover:text-foreground md:hidden dark:hover:bg-white/[0.10]"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Deep-Blur Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="pointer-events-auto fixed inset-0 -z-10 bg-black/25 md:hidden"
              aria-hidden
            />
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="glass-deep-scrolled pointer-events-auto mx-auto mt-2.5 max-w-7xl overflow-hidden rounded-3xl md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1 p-3">
                {NAV_LINKS.map((link) => {
                  const isActive = active === link.href;
                  return (
                    <button
                      key={link.href}
                      type="button"
                      onClick={() => handleNav(link.href)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[#672FFC]/15 text-[#3B82F6] dark:bg-[#672FFC]/22 dark:text-[#A78BFA]"
                          : "text-foreground/80 hover:bg-foreground/[0.05] hover:text-foreground dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="size-1.5 rounded-full bg-[#672FFC] dark:bg-[#A78BFA]" />
                      )}
                    </button>
                  );
                })}
                <div className="mt-1.5 border-t border-foreground/10 pt-2.5 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => handleNav("#contact")}
                    className="allow-shadow flex h-11 w-full items-center justify-center gap-1.5 rounded-2xl text-sm font-semibold text-white"
                    style={{
                      background:
                        "linear-gradient(105deg, #2563EB 0%, #672FFC 58%, #9333EA 100%)",
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.3), 0 8px 24px -4px rgba(99,102,241,0.5)",
                    }}
                  >
                    Book a Call
                    <ArrowUpRight className="size-4" />
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
