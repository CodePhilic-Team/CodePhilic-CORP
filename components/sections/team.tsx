"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
type TeamMember = {
  name: string;
  image: string;
  role: string;
  primaryRole?: string;
  secondaryRole?: string;
  executiveRoles?: string[];
  bio?: string;
  initials: string;
  accent: string;
  social: {
    linkedin?: string;
    github?: string;
    fb?: string;
    twitter?: string;
    website?: string;
    email?: string;
  };
};

const team: TeamMember[] = [
  {
    name: "Md. Rakibul Islam",
    image: "/team/rakibx.jpg",
    role: "Leading Founder & CEO · Managing Director · Director",
    primaryRole: "Leading Founder & CEO",
    secondaryRole: "Managing Director · Director",
    executiveRoles: [
      "Leading Founder & CEO (Chief Executive Officer)",
      "Managing Director & Director",
      "CTO (Chief Technology Officer) · CSO (Chief Strategy Officer)",
    ],
    initials: "RI",
    accent: "#3B82F6",
    social: {
      linkedin: "https://www.linkedin.com/in/rakibul-islam-8372852bb/",
      github: "https://github.com/rakibtkg",
      email: "rakibulislammbstu32@gmail.com",
    },
  },
  {
    name: "Dhruba Paul",
    image: "/team/dhrubax.jpg",
    role: "Co-Founder & CMO · Director",
    primaryRole: "Co-Founder & CMO",
    secondaryRole: "Director",
    executiveRoles: [
      "Co-Founder & CMO (Chief Marketing Officer)",
      "Director",
      "CRO (Chief Revenue Officer) · CPO (Chief Product Officer)",
    ],
    initials: "DP",
    accent: "#10B981",
    social: {
      linkedin: "https://www.linkedin.com/in/dhruba-paul-69342b363/",
      github: "https://github.com/DHRUBA-NIRO",
      email: "dhrubacse276mbstu@gmail.com",
    },
  },
  {
    name: "Iftekhar Alam Shuvo",
    image: "/team/shuvox.jpg",
    role: "Co-Founder & CFO · Director",
    primaryRole: "Co-Founder & CFO",
    secondaryRole: "Director",
    executiveRoles: [
      "Co-Founder & CFO (Chief Financial Officer)",
      "Director",
      "Compliance & Finance Lead · Advisory CSO",
    ],
    initials: "IS",
    accent: "#F59E0B",
    social: {
      linkedin: "https://www.linkedin.com/in/iftekhar-alam-shuvo-4742842bb/",
      github: "https://github.com/SHUVOika",
      email: "ikashuvo8@gmail.com",
    },
  },
  {
    name: "Md. Habibur Rahman",
    image: "/team/himaloyx.jpg",
    role: "Co-Founder & COO · Director",
    primaryRole: "Co-Founder & COO",
    secondaryRole: "Director",
    executiveRoles: [
      "Co-Founder & COO (Chief Operating Officer)",
      "Director",
      "CBO (Chief Business Officer) · Advisory CTO",
    ],
    initials: "HR",
    accent: "#8B5CF6",
    social: {
      linkedin: "https://www.linkedin.com/in/habib007/",
      github: "https://github.com/himaloy007",
      email: "md.habiburrahman00369@gmail.com",
    },
  },
];

const advisors: TeamMember[] = [
  {
    name: "Dr. Md. Sazzad Hossain",
    image: "/team/sazzad_1778071366_2186ca1d.jpeg",
    role: "Academic & Strategic Advisor",
    primaryRole: "Advisor",
    secondaryRole: "MBSTU Faculty",
    bio: "Professor, Department of Computer Science and Engineering (CSE), Mawlana Bhashani Science and Technology University (MBSTU).\n\nAdvising CodePhilic on advanced technology, strategic development, and academic-industry alignment.",
    initials: "SH",
    accent: "#6366F1",
    social: {
      website: "https://cse.mbstu.ac.bd/teacher/dr-md-sazzad-hossain",
    },
  },
  {
    name: "Dr. Mostofa Kamal Nasir",
    image: "/team/advisor2.jpg",
    role: "Academic & Strategic Advisor",
    primaryRole: "Advisor",
    secondaryRole: "MBSTU Faculty",
    bio: "Department of Computer Science and Engineering (CSE), Mawlana Bhashani Science and Technology University (MBSTU).\n\nAdvising CodePhilic on technology, strategic development, and academic-industry alignment.",
    initials: "MN",
    accent: "#0EA5E9",
    social: {
      website: "https://cse.mbstu.ac.bd/teacher/dr-mostofa-kamal-nasir",
    },
  },
];

const CUTOUTS: Record<string, string> = {
  "Md. Rakibul Islam": "/team/codephilic/rbf.webp",
  "Dhruba Paul": "/team/codephilic/dp.webp",
  "Iftekhar Alam Shuvo": "/team/codephilic/sb.webp",
  "Md. Habibur Rahman": "/team/codephilic/hbff.webp",
};

/** Cut-out portrait standing on an accent stage; the head breaks out of the top edge. */
function MemberCard({ member, i, inView }: { member: TeamMember; i: number; inView: boolean }) {
  const c = member.accent;
  const social = "flex size-9 items-center justify-center rounded-full bg-foreground/[0.07] text-foreground/80 transition-colors hover:bg-foreground hover:text-background";
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group allow-shadow relative flex flex-col pt-12"
    >
      {/* Stage */}
      <div className="relative h-[185px]">
        <div
          className="absolute inset-0 overflow-hidden rounded-t-[28px]"
          style={{ background: `linear-gradient(180deg, ${c}55 0%, ${c}1A 70%, transparent)` }}
        >
          <span
            aria-hidden
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 select-none font-display text-[130px] font-bold leading-none tracking-[-0.06em] transition-transform duration-700 group-hover:scale-110"
            style={{ color: `${c}38` }}
          >
            {member.initials}
          </span>
          <span className="absolute left-5 top-4 font-code text-[10px] font-bold tracking-[0.2em]" style={{ color: c }}>
            {String(i + 1).padStart(2, "0")} / {String(team.length).padStart(2, "0")}
          </span>
        </div>
        <div className="absolute bottom-0 left-1/2 aspect-square w-[78%] -translate-x-1/2 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.04]">
          <Image
            src={CUTOUTS[member.name] ?? member.image}
            alt={member.name}
            fill
            sizes="(min-width:1024px) 30vw, 70vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>

      {/* Body */}
      <div
        className="relative z-10 flex flex-1 flex-col gap-4 rounded-b-[28px] p-6 pt-5"
        style={{ background: `linear-gradient(180deg, ${c}1A, rgba(255,255,255,0.03) 45%)` }}
      >
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-foreground">{member.name}</h3>
          <span className="font-code text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: c }}>
            {member.primaryRole || member.role}
          </span>
          {member.secondaryRole && <span className="text-xs text-foreground/55">{member.secondaryRole}</span>}
        </div>
        <ul className="flex-1 space-y-1.5">
          {member.executiveRoles?.map((r) => (
            <li key={r} className="flex items-start gap-2 text-xs leading-relaxed text-foreground/70">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full" style={{ background: c }} />
              {r}
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          {member.social.linkedin && (
            <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} LinkedIn`} className={social}><FaLinkedin className="size-4" /></a>
          )}
          {member.social.github && (
            <a href={member.social.github} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} GitHub`} className={social}><FaGithub className="size-4" /></a>
          )}
          {member.social.email && (
            <a href={`mailto:${member.social.email}`} aria-label={`${member.name} Email`} title={member.social.email} className={social}><FaEnvelope className="size-4" /></a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Team() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="team" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(59,130,246,0.07), transparent)" }}
      />
      <div className="container relative z-10 mx-auto max-w-7xl px-4 md:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex max-w-3xl flex-col gap-4"
        >
          <span className="font-code text-xs font-bold uppercase tracking-[0.22em] text-[#3B82F6]">The Team</span>
          <h2 className="font-heading text-4xl font-bold tracking-tighter text-foreground md:text-5xl">
            The people behind <span className="text-gradient-brand">the craft</span>
          </h2>
          <p className="font-sans text-lg leading-relaxed text-foreground/60 sm:text-xl">
            CodePhilic is founded and operated by a four-member leadership team with responsibilities spanning technology, product development, marketing, finance and operations.
            <br /><br />
            The founding team remains actively involved in product development, engineering and day-to-day company operations, with each founder leading a primary area of the business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <MemberCard key={m.name} member={m} i={i} inView={inView} />
          ))}
        </div>

        {/* Advisor: a compact horizontal cards, two to a row */}
        <h2 className="mb-8 mt-24 font-heading text-3xl font-bold tracking-tighter text-foreground md:text-4xl">Advisor</h2>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {advisors.map((a) => (
          <motion.div
            key={a.name}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="grid h-full items-center gap-5 overflow-hidden rounded-[28px] p-5 sm:grid-cols-[130px_1fr] sm:gap-6"
              style={{ background: `linear-gradient(120deg, ${a.accent}26, rgba(255,255,255,0.03) 60%)` }}
            >
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[130px] overflow-hidden rounded-[20px]">
                <Image src={a.image} alt={a.name} fill sizes="130px" className="object-cover object-top" />
              </div>
              <div className="flex flex-col gap-3">
                <span className="font-code text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: a.accent }}>
                  {a.primaryRole} · {a.secondaryRole}
                </span>
                <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-foreground md:text-2xl">{a.name}</h3>
                <p className="whitespace-pre-line font-sans text-[13px] leading-relaxed text-foreground/65">{a.bio}</p>
                {a.social.website && (
                  <a
                    href={a.social.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="MBSTU Faculty Profile"
                    className="group inline-flex w-fit items-center gap-2 rounded-full bg-foreground/10 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    MBSTU Faculty Profile
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
        </div>
      </div>
    </section>
  );
}
