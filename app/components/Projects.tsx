"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Cpu, Eye, Coins } from "lucide-react";
import { GithubIcon } from "./Icons";

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay, ease: "easeOut" }} className={className}>
      {children}
    </motion.div>
  );
}

type Project = {
  id: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  accent: string;
  glowColor: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  note?: string;
  tech: string[];
  highlights: string[];
  github: string;
  live?: string;
  liveLabel?: string;
};

const projects: Project[] = [
  {
    id: 1,
    icon: Cpu,
    color: "blue",
    accent: "from-blue-600/20 to-transparent",
    glowColor: "hover:shadow-blue-500/10",
    number: "01",
    title: "AgroConnect Pro",
    subtitle: "Digital Agriculture Platform",
    description:
      "A digital agriculture platform designed to connect farmers and dealers through crop tracking, marketplace workflows, fertiliser recommendations, and a demonstration crop-disease identification feature.",
    note: "The disease identification feature is a demonstration classifier, not a production-grade ML model. WhatsApp notifications depend on message delivery conditions.",
    tech: ["React", "FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "JWT", "Twilio", "Vercel"],
    highlights: [
      "Farmer and dealer role-based workflows",
      "Crop and farm lifecycle tracking",
      "Fertiliser recommendation engine",
      "Demonstration disease classifier",
      "Marketplace connectivity layer",
      "WhatsApp order notification via Twilio",
    ],
    github: "https://github.com/hshivakumar124/agroconnect",
    live: "https://agroconnect-pro-rust.vercel.app",
    liveLabel: "Live Demo",
  },
  {
    id: 2,
    icon: Eye,
    color: "violet",
    accent: "from-violet-600/20 to-transparent",
    glowColor: "hover:shadow-violet-500/10",
    number: "02",
    title: "AttendAI",
    subtitle: "Computer-Vision Classroom Intelligence",
    description:
      "A technically ambitious full-stack computer-vision platform designed for smart educational environments — combining real-time facial recognition, engagement analysis, and biometric-safe attendance tracking.",
    note: "This is an engineering project. It has not been certified for legal compliance or deployed in a production institution.",
    tech: ["React 18", "TypeScript", "Vite", "FastAPI", "Python", "PostgreSQL", "Redis", "WebSockets", "Docker", "YOLOv8", "ArcFace"],
    highlights: [
      "Facial recognition architecture (ArcFace)",
      "Multi-object tracking with ByteTrack",
      "3D head-pose estimation",
      "Temporal drowsiness detection",
      "Device distraction analysis",
      "Explainable engagement scoring",
      "Real-time WebSocket telemetry",
      "Biometric consent and opt-out controls",
      "Encrypted biometric feature storage",
    ],
    github: "https://github.com/hshivakumar124/AttendAI",
  },
  {
    id: 3,
    icon: Coins,
    color: "amber",
    accent: "from-amber-600/20 to-transparent",
    glowColor: "hover:shadow-amber-500/10",
    number: "03",
    title: "CryptoFolio",
    subtitle: "Decentralised Portfolio Tracker",
    description:
      "A decentralised cryptocurrency portfolio tracker and market analytics dashboard powered by Ethereum smart contracts and real-time market data from CoinGecko.",
    note: "Uses a local Hardhat EVM network. Not deployed on Ethereum mainnet.",
    tech: ["Solidity 0.8.20", "Ethereum", "Hardhat", "Ethers.js", "JavaScript", "HTML", "CSS", "CoinGecko API"],
    highlights: [
      "Solidity smart contracts (0.8.20)",
      "Local Hardhat EVM blockchain",
      "On-chain portfolio ledger",
      "Blockchain transaction handling",
      "Real-time market valuation",
      "Cryptocurrency analytics dashboard",
    ],
    github: "https://github.com/hshivakumar124/cryptofolio-blockchain",
  },
];

const colorDot: Record<string, string> = {
  blue: "bg-blue-500",
  violet: "bg-violet-500",
  amber: "bg-amber-500",
};
const colorText: Record<string, string> = {
  blue: "text-blue-400",
  violet: "text-violet-400",
  amber: "text-amber-400",
};
const colorTopBar: Record<string, string> = {
  blue: "from-blue-500 via-blue-500/40 to-transparent",
  violet: "from-violet-500 via-violet-500/40 to-transparent",
  amber: "from-amber-500 via-amber-500/40 to-transparent",
};
const colorBadge: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-300 border-blue-500/20",
  violet: "bg-violet-500/10 text-violet-300 border-violet-500/20",
  amber: "bg-amber-500/10 text-amber-300 border-amber-500/20",
};
const colorIcon: Record<string, string> = {
  blue: "text-blue-400 bg-blue-500/10 border-blue-500/30",
  violet: "text-violet-400 bg-violet-500/10 border-violet-500/30",
  amber: "text-amber-400 bg-amber-500/10 border-amber-500/30",
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">03 / Projects</span>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">Featured Projects</h2>
          <p className="mt-3 text-slate-400 max-w-xl">
            Real projects built to solve real problems — each one combining multiple technologies across the stack.
          </p>
        </FadeIn>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <FadeIn key={project.id} delay={i * 0.1}>
              <div
                className={`group relative rounded-2xl border border-slate-800 bg-[#111827] overflow-hidden hover:border-slate-700 transition-all duration-300 hover:shadow-xl ${project.glowColor}`}
              >
                {/* Gradient top bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${colorTopBar[project.color] || "from-blue-500 to-transparent"}`} />

                <div className="p-6 sm:p-8">
                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left */}
                    <div className="flex-1 space-y-5">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl border ${colorIcon[project.color]} shrink-0`}>
                          <project.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-mono font-bold ${colorText[project.color] || "text-slate-400"}`}>
                              {project.number}
                            </span>
                            {project.live && (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 font-medium">
                                Live
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl font-bold text-slate-100">{project.title}</h3>
                          <p className="text-sm text-slate-500 mt-0.5">{project.subtitle}</p>
                        </div>
                      </div>

                      <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>

                      {project.note && (
                        <p className="text-xs text-slate-600 italic border-l-2 border-slate-700 pl-3 leading-relaxed">
                          {project.note}
                        </p>
                      )}

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span key={t} className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${colorBadge[project.color]}`}>
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div className="flex flex-wrap gap-3 pt-1">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:text-slate-100 hover:border-slate-500 hover:bg-slate-800/60 text-sm font-medium transition-all duration-200"
                        >
                          <GithubIcon className="w-4 h-4" />
                          GitHub
                        </a>
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${colorBadge[project.color]} border hover:brightness-125`}
                          >
                            <ExternalLink className="w-4 h-4" />
                            {project.liveLabel || "Live Demo"}
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Right — highlights */}
                    <div className="lg:w-72 xl:w-80 shrink-0">
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                        Technical Highlights
                      </h4>
                      <ul className="space-y-2">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-xs text-slate-400">
                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${colorDot[project.color]}`} />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
