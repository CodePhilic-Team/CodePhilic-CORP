"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Linkedin, Facebook } from "lucide-react";
import DecryptedText from "@/components/DecryptedText";
import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiVuedotjs,
  SiAngular,
  SiFlutter,
  SiKotlin,
  SiSwift,
  SiAndroid,
  SiApple,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiLaravel,
  SiPhp,
  SiPython,
  SiDjango,
  SiFastapi,
  SiOpenjdk,
  SiSpringboot,
  SiGo,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiFirebase,
  SiGraphql,
  SiDocker,
  SiKubernetes,
  SiTensorflow,
  SiPytorch,
  SiArduino,
  SiRaspberrypi,
} from "react-icons/si";



type Stack = { name: string; Icon: IconType; color?: string };

const ROW1: Stack[] = [
  { name: "NEXT.JS", Icon: SiNextdotjs },
  { name: "REACT", Icon: SiReact, color: "#61DAFB" },
  { name: "TYPESCRIPT", Icon: SiTypescript, color: "#3178C6" },
  { name: "TAILWIND CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "VUE.JS", Icon: SiVuedotjs, color: "#4FC08D" },
  { name: "ANGULAR", Icon: SiAngular, color: "#DD0031" },
  { name: "FLUTTER", Icon: SiFlutter, color: "#54C5F8" },
  { name: "KOTLIN", Icon: SiKotlin, color: "#7F52FF" },
  { name: "SWIFT", Icon: SiSwift, color: "#F05138" },
  { name: "ANDROID", Icon: SiAndroid, color: "#3DDC84" },
  { name: "IOS", Icon: SiApple },
];

const ROW2: Stack[] = [
  { name: "NODE.JS", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "EXPRESS.JS", Icon: SiExpress },
  { name: "NESTJS", Icon: SiNestjs, color: "#E0234E" },
  { name: "LARAVEL", Icon: SiLaravel, color: "#FF2D20" },
  { name: "PHP", Icon: SiPhp, color: "#777BB4" },
  { name: "PYTHON", Icon: SiPython, color: "#3776AB" },
  { name: "DJANGO", Icon: SiDjango, color: "#44B78B" },
  { name: "FASTAPI", Icon: SiFastapi, color: "#009688" },
  { name: "JAVA", Icon: SiOpenjdk },
  { name: "SPRING BOOT", Icon: SiSpringboot, color: "#6DB33F" },
  { name: "GO", Icon: SiGo, color: "#00ADD8" },
];

const ROW3: Stack[] = [
  { name: "POSTGRESQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "MYSQL", Icon: SiMysql, color: "#4479A1" },
  { name: "MONGODB", Icon: SiMongodb, color: "#47A248" },
  { name: "REDIS", Icon: SiRedis, color: "#FF4438" },
  { name: "FIREBASE", Icon: SiFirebase, color: "#DD2C00" },
  { name: "GRAPHQL", Icon: SiGraphql, color: "#E10098" },
  { name: "DOCKER", Icon: SiDocker, color: "#2496ED" },
  { name: "KUBERNETES", Icon: SiKubernetes, color: "#326CE5" },
  { name: "TENSORFLOW", Icon: SiTensorflow, color: "#FF6F00" },
  { name: "PYTORCH", Icon: SiPytorch, color: "#EE4C2C" },
  { name: "ARDUINO", Icon: SiArduino, color: "#00878F" },
  { name: "RASPBERRY PI", Icon: SiRaspberrypi, color: "#A22846" },
];

function MarqueeRow({ items, reverse = false }: { items: Stack[]; reverse?: boolean }) {
  // four copies: each half must be wider than large screens for a seamless loop
  const looped = [...items, ...items, ...items, ...items];
  return (
    <div className="w-full overflow-hidden py-1">
      <div
        className={`flex w-max motion-reduce:animate-none ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ animationDuration: `${items.length * 7}s` }}
      >
        {looped.map(({ name, Icon, color }, i) => (
          // logos only; the name stays available to screen readers and on hover
          <span key={i} title={name} className="flex shrink-0 items-center pr-14 text-slate-900 md:pr-20 dark:text-white">
            <Icon role="img" aria-label={name} className="size-11 md:size-14" style={{ color }} />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer
      className="flex flex-col relative overflow-hidden bg-slate-100 dark:bg-[#09090b] border-t border-slate-200 dark:border-white/[0.08]"
    >
      <div className="w-full relative py-12 md:py-24 overflow-hidden border-b border-slate-200 dark:border-white/[0.08]">
        <div className="absolute inset-0 z-0 opacity-10 dark:opacity-20 pointer-events-none">
          
        </div>
        {/* Futuristic HUD-style title */}
        <div className="relative z-10 mb-10 flex flex-col items-center gap-4 px-4 text-center md:mb-14">
          <div className="flex items-center gap-3">
            <span aria-hidden className="h-px w-10 bg-gradient-to-r from-transparent to-[#3B82F6] md:w-20" />
           
            <span aria-hidden className="h-px w-10 bg-gradient-to-l from-transparent to-[#3B82F6] md:w-20" />
          </div>

          <h2 className="text-gradient-brand font-future text-2xl font-extrabold uppercase tracking-[0.12em] sm:text-4xl md:text-6xl">
            <DecryptedText
              text="Our Tech Stacks"
              animateOn="view"
              sequential={true}
              speed={90}
              revealDirection="start"
              encryptedClassName="[-webkit-text-fill-color:#41CCFB] opacity-70"
            />
          </h2>

          {/* scanner line with end nodes */}
          <div aria-hidden className="flex w-full max-w-md items-center">
            <span className="size-1.5 rotate-45 bg-[#3B82F6]" />
            <span className="h-px flex-1 bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6]/20 to-transparent" />
            <span className="allow-shadow h-1 w-16 bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#CE6BFC] shadow-[0_0_16px_2px_rgba(139,92,246,0.7)]" />
            <span className="h-px flex-1 bg-gradient-to-l from-[#CE6BFC] via-[#8B5CF6]/20 to-transparent" />
            <span className="size-1.5 rotate-45 bg-[#CE6BFC]" />
          </div>

          {/* Motto */}
          <p className="font-future text-sm font-medium uppercase tracking-[0.18em] text-slate-700 sm:text-lg dark:text-white/80">
            <span className="text-gradient-brand font-black">YES,</span> we cover your stack
          </p>
        </div>
        <div className="w-full overflow-hidden select-none pointer-events-none relative z-10 flex flex-col gap-6">
          <MarqueeRow items={ROW1} />
          <MarqueeRow items={ROW2} reverse />
          <MarqueeRow items={ROW3} />
        </div>
      </div>
      <div className="container max-w-7xl mx-auto px-4 md:px-6 py-12 flex flex-col gap-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-1 sm:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="/logo/CodePhilic_logo_vector.svg"
                alt="CodePhilic Logo"
                width={36}
                height={40}
                unoptimized
                className="h-10 w-auto"
              />
              <span className="font-heading text-xl font-bold tracking-[0.02em] text-slate-900 dark:text-white">
                CODEPHILIC <span className="font-medium text-slate-500 dark:text-white/60">Limited</span>
              </span>
            </Link>
            <p className="text-slate-500 dark:text-[#94A3B8] max-w-xs text-sm leading-relaxed mb-4">
              CodePhilic is a Bangladesh-based technology company building scalable SaaS and AI products while developing custom digital systems for organizations, institutions and businesses.
            </p>
            <div className="flex flex-col gap-3">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Contact: <a href="mailto:contact@codephilic.com" className="text-[#3B82F6] hover:underline">contact@codephilic.com</a>
              </p>
              <div className="text-sm text-slate-500 dark:text-[#94A3B8] flex flex-col gap-2 mt-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Phone:</span>
                <div className="flex flex-col lg:flex-row lg:flex-wrap gap-1.5 lg:gap-4">
                  <a href="tel:01812049163" className="hover:text-[#3B82F6] transition-colors whitespace-nowrap">
                    01812049163 (Rakibul)
                  </a>
                  <a href="tel:01725889798" className="hover:text-[#3B82F6] transition-colors whitespace-nowrap">
                    01725889798 (Habib)
                  </a>
                  <a href="tel:01765848893" className="hover:text-[#3B82F6] transition-colors whitespace-nowrap">
                    01765848893 (Dhruba)
                  </a>
                  <a href="tel:01777990263" className="hover:text-[#3B82F6] transition-colors whitespace-nowrap">
                    01777990263 (Shuvo)
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-xs tracking-widest uppercase text-slate-900 dark:text-white font-heading">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-[#94A3B8]">
              <li><a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-slate-900 dark:hover:text-white transition-colors">Services</a></li>
              <li><a href="#work" className="hover:text-slate-900 dark:hover:text-white transition-colors">Our Work</a></li>
              <li><a href="#contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-xs tracking-widest uppercase text-slate-900 dark:text-white font-heading">
              Social
            </h4>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-[#94A3B8]">

              <li>
                <a href="https://www.linkedin.com/company/codephilic-limited/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors inline-flex items-center gap-1.5">
                  <Linkedin className="size-3.5" /> LinkedIn <ArrowUpRight className="size-3 opacity-50" />
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/share/1UyoDxc6iB/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors inline-flex items-center gap-1.5">
                  <Facebook className="size-3.5" /> Facebook <ArrowUpRight className="size-3 opacity-50" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 dark:text-[#94A3B8]/50 border-t border-slate-200 dark:border-white/[0.08]"
        >
          <p>© {new Date().getFullYear()} CodePhilic Limited. All rights reserved.</p>
          <div className="flex items-center gap-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-slate-600 dark:hover:text-[#94A3B8] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600 dark:hover:text-[#94A3B8] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

