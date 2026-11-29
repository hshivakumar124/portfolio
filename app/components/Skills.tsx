"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: "easeOut" }} className={className}>
      {children}
    </motion.div>
  );
}

type Skill = { name: string; level: "core" | "learning" | "familiar" };

const skillGroups: { category: string; color: string; accent: string; skills: Skill[] }[] = [
  {
    category: "Programming Languages",
    color: "blue",
    accent: "border-blue-500/30 bg-blue-500/5",
    skills: [
      { name: "Python", level: "core" },
      { name: "JavaScript", level: "core" },
      { name: "Java", level: "familiar" },
      { name: "C", level: "familiar" },
      { name: "TypeScript", level: "learning" },
    ],
  },
  {
    category: "Frontend",
    color: "cyan",
    accent: "border-cyan-500/30 bg-cyan-500/5",
    skills: [
      { name: "React", level: "core" },
      { name: "HTML", level: "core" },
      { name: "CSS", level: "core" },
      { name: "Next.js", level: "learning" },
      { name: "Tailwind CSS", level: "learning" },
    ],
  },
  {
    category: "Backend",
    color: "violet",
    accent: "border-violet-500/30 bg-violet-500/5",
    skills: [
      { name: "FastAPI", level: "core" },
      { name: "REST APIs", level: "core" },
      { name: "Node.js", level: "familiar" },
      { name: "WebSockets", level: "learning" },
    ],
  },
  {
    category: "Databases",
    color: "emerald",
    accent: "border-emerald-500/30 bg-emerald-500/5",
    skills: [
      { name: "PostgreSQL", level: "core" },
      { name: "MySQL", level: "familiar" },
      { name: "Supabase", level: "familiar" },
      { name: "Redis", level: "learning" },
    ],
  },
  {
    category: "Cloud & DevOps",
    color: "orange",
    accent: "border-orange-500/30 bg-orange-500/5",
    skills: [
      { name: "Docker", level: "familiar" },
      { name: "GitHub Actions", level: "familiar" },
      { name: "Vercel", level: "core" },
      { name: "Render", level: "familiar" },
      { name: "CI/CD", level: "learning" },
    ],
  },
  {
    category: "AI & Computer Vision",
    color: "pink",
    accent: "border-pink-500/30 bg-pink-500/5",
    skills: [
      { name: "AI API Integration", level: "core" },
      { name: "Computer Vision", level: "learning" },
      { name: "YOLOv8", level: "learning" },
      { name: "AI/ML Fundamentals", level: "familiar" },
    ],
  },
  {
    category: "Tools & Platforms",
    color: "slate",
    accent: "border-slate-500/30 bg-slate-500/5",
    skills: [
      { name: "Git", level: "core" },
      { name: "GitHub", level: "core" },
      { name: "VS Code", level: "core" },
      { name: "Postman", level: "familiar" },
    ],
  },
];

const levelStyle: Record<Skill["level"], string> = {
  core: "bg-blue-500/15 text-blue-300 border border-blue-500/30",
  familiar: "bg-slate-700/50 text-slate-300 border border-slate-600/40",
  learning: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
};
const levelLabel: Record<Skill["level"], string> = {
  core: "Core",
  familiar: "Familiar",
  learning: "Learning",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-[#0a0e1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">02 / Skills</span>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">Technical Skills</h2>
        </FadeIn>

        {/* Legend */}
        <FadeIn delay={0.1} className="flex flex-wrap gap-3 mb-12">
          {(["core", "familiar", "learning"] as Skill["level"][]).map((lvl) => (
            <span key={lvl} className={`text-xs px-2.5 py-1 rounded-full font-medium ${levelStyle[lvl]}`}>
              {levelLabel[lvl]}
            </span>
          ))}
          <span className="text-xs text-slate-600 self-center ml-2">— skill level indicator</span>
        </FadeIn>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {skillGroups.map((group, gi) => (
            <FadeIn key={group.category} delay={gi * 0.07}>
              <div className={`p-5 rounded-xl border glass h-full ${group.accent} hover:brightness-110 transition-all duration-300`}>
                <h3 className="text-sm font-semibold text-slate-200 mb-4">{group.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill.name} className={`text-xs px-2.5 py-1 rounded-lg font-medium ${levelStyle[skill.level]}`}>
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
