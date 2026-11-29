"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Code, Cloud, Brain } from "lucide-react";

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const highlights = [
  {
    icon: Code,
    color: "blue",
    title: "Full-Stack Development",
    desc: "Building end-to-end applications with React frontends, FastAPI/Node.js backends, and relational databases.",
  },
  {
    icon: Cloud,
    color: "cyan",
    title: "Cloud & DevOps",
    desc: "Containerising applications with Docker, automating workflows with GitHub Actions, and deploying to Vercel and Render.",
  },
  {
    icon: Brain,
    color: "violet",
    title: "Applied AI",
    desc: "Integrating AI APIs and computer-vision pipelines into real-world projects — practical AI, not just theory.",
  },
];

const colorMap: Record<string, string> = {
  blue: "border-blue-500/30 bg-blue-500/5 text-blue-400",
  cyan: "border-cyan-500/30 bg-cyan-500/5 text-cyan-400",
  violet: "border-violet-500/30 bg-violet-500/5 text-violet-400",
};

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <FadeIn className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">01 / About</span>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">About Me</h2>
        </FadeIn>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Text block */}
          <div className="lg:col-span-3 space-y-6">
            <FadeIn delay={0.1}>
              <p className="text-slate-300 text-lg leading-relaxed">
                I&apos;m a third-year Computer Science Engineering student with a genuine interest in
                building software that works in the real world — not just in the classroom.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-slate-400 leading-relaxed">
                My focus sits at the intersection of full-stack development, cloud infrastructure, and applied AI.
                I enjoy taking a project from an idea all the way to a deployed application —
                designing the data model, writing the API, connecting the frontend, containerising the service,
                and shipping it to a live URL.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-slate-400 leading-relaxed">
                I&apos;ve built projects spanning agricultural platforms, computer-vision attendance systems,
                and blockchain-based portfolio trackers — each one pushing me to learn a new stack,
                solve a real problem, and write cleaner code than the last.
              </p>
            </FadeIn>

            {/* Quick facts */}
            <FadeIn delay={0.4}>
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <GraduationCap className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>B.Tech CSE — 3rd Year</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>India</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Cards */}
          <div className="lg:col-span-2 space-y-4">
            {highlights.map((item, i) => (
              <FadeIn key={item.title} delay={0.15 * (i + 1)}>
                <div
                  className={`p-5 rounded-xl border glass hover:border-opacity-60 transition-all duration-300 group ${colorMap[item.color]}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-2.5 rounded-lg border ${colorMap[item.color]} shrink-0`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-100 text-sm mb-1">{item.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
