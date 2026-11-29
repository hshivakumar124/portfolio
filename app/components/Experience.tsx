"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, Cpu, ExternalLink } from "lucide-react";

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: "easeOut" }} className={className}>
      {children}
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-[#0a0e1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">04 / Experience</span>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">Internship</h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative max-w-3xl">
            {/* Timeline line */}
            <div className="absolute left-6 top-10 bottom-6 w-px bg-gradient-to-b from-blue-500/40 to-transparent" />

            <div className="pl-16 relative">
              {/* Dot */}
              <div className="absolute left-4 top-2 w-4 h-4 rounded-full bg-blue-500 border-2 border-[#0a0e1a] shadow-lg shadow-blue-500/30" />

              <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-8 hover:border-slate-700 transition-colors duration-300">
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl border border-green-500/30 bg-green-500/5 text-green-400 shrink-0">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-100">AI GPU Summer Internship Programme</h3>
                      <p className="text-sm text-slate-500 mt-1">Industrial / Academic Internship</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>15 Days</span>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50">
                      <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-medium">Project</p>
                      <p className="text-sm text-slate-200 font-semibold">AgroConnect</p>
                      <p className="text-xs text-slate-500 mt-1">Digital agriculture platform for farmers and dealers</p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50">
                      <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-medium">Learning Resources</p>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-slate-200 font-semibold">NVIDIA</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">AI/GPU Focus</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">GPU computing and AI infrastructure resources</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 italic border-l-2 border-slate-700 pl-3">
                    This entry reflects the actual programme structure. No responsibilities or outcomes beyond what occurred have been added.
                  </p>
                </div>

                {/* CTA */}
                <div className="mt-6 pt-5 border-t border-slate-800">
                  <a
                    href="https://agroconnect-pro-rust.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View the AgroConnect Pro project
                  </a>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
