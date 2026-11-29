"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Download, ArrowDown, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Ambient blobs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-8 pointer-events-none"
        style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-xs font-medium w-fit"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Available for internships & opportunities
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-none">
                <span className="text-slate-100">Shivakumar</span>
                <br />
                <span className="gradient-text">H</span>
              </h1>
            </motion.div>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-400 font-medium"
            >
              Full-Stack Developer&nbsp;
              <span className="text-slate-600">|</span>&nbsp;
              Cloud &amp; DevOps&nbsp;
              <span className="text-slate-600">|</span>&nbsp;
              AI
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg"
            >
              Building practical software across Full-Stack, Cloud, and AI.
              A CSE student focused on shipping real applications — from frontend interfaces to backend services, databases, and deployed cloud infrastructure.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <button
                onClick={scrollToProjects}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 flex items-center gap-2"
              >
                <Terminal className="w-4 h-4" />
                View Projects
              </button>
              <a
                href="/resume.pdf"
                download
                className="px-6 py-3 rounded-xl border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-slate-100 font-semibold text-sm transition-all duration-200 hover:bg-slate-800/60 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-4"
            >
              <a
                href="https://github.com/hshivakumar124"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-600 hover:bg-slate-800/60 transition-all duration-200"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/h-shivakumar"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-slate-800 text-slate-400 hover:text-blue-400 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="mailto:hershiva124@gmail.com"
                className="p-2.5 rounded-lg border border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-600 hover:bg-slate-800/60 transition-all duration-200"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <span className="w-px h-5 bg-slate-800" />
              <span className="text-xs text-slate-600">India</span>
            </motion.div>
          </div>

          {/* Right — profile / visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-blue-500/20"
                style={{ margin: "-24px" }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-violet-500/15"
                style={{ margin: "-48px" }}
              />

              {/* Profile image container */}
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-slate-700 glow-blue bg-gradient-to-br from-slate-900 via-[#0d1120] to-blue-950/50">
                {!imgError ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src="/profile.jpg"
                    alt="Shivakumar H"
                    className="w-full h-full object-cover scale-[1.03]"
                    onLoad={(e) => {
                      if (e.currentTarget.naturalWidth === 0) setImgError(true);
                    }}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-900/40 via-[#0d1120] to-violet-900/40 select-none">
                    <span className="text-6xl sm:text-7xl font-bold gradient-text">SH</span>
                    <span className="text-[11px] font-mono text-slate-400 mt-2 tracking-widest uppercase">
                      Full-Stack · Cloud · AI
                    </span>
                  </div>
                )}
              </div>

              {/* Floating tech badges */}
              <FloatingBadge className="absolute -top-4 -right-4 sm:-top-2 sm:-right-8" label="React" color="blue" delayIndex={0} />
              <FloatingBadge className="absolute -bottom-4 -left-4 sm:-bottom-2 sm:-left-8" label="FastAPI" color="green" delayIndex={1} />
              <FloatingBadge className="absolute top-1/2 -right-10 sm:-right-16" label="Docker" color="cyan" delayIndex={2} />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center mt-16"
        >
          <motion.button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="text-slate-600 hover:text-slate-400 transition-colors"
            aria-label="Scroll down"
          >
            <ArrowDown className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

const delays = [0.4, 1.1, 0.7];

function FloatingBadge({
  label,
  color,
  className,
  delayIndex = 0,
}: {
  label: string;
  color: "blue" | "green" | "cyan" | "violet";
  className?: string;
  delayIndex?: number;
}) {
  const colorMap = {
    blue: "border-blue-500/40 bg-blue-500/10 text-blue-300",
    green: "border-green-500/40 bg-green-500/10 text-green-300",
    cyan: "border-cyan-500/40 bg-cyan-500/10 text-cyan-300",
    violet: "border-violet-500/40 bg-violet-500/10 text-violet-300",
  };
  return (
    <motion.span
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: delays[delayIndex % delays.length] }}
      className={`${className} px-2.5 py-1 rounded-lg border text-xs font-semibold ${colorMap[color]} glass`}
    >
      {label}
    </motion.span>
  );
}
