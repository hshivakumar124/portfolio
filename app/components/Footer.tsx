"use client";

import { useSyncExternalStore } from "react";
import { Mail, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

const emptySubscribe = () => () => {};

export default function Footer() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="border-t border-slate-800 bg-[#080b12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <Code2 className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold text-slate-100 text-sm">Shivakumar H</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Full-Stack Developer | Cloud &amp; DevOps | AI
              <br />
              Building practical software across the stack.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Navigate</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Connect</p>
            <div className="space-y-3">
              <a href="https://github.com/hshivakumar124" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm text-slate-500 hover:text-slate-300 transition-colors">
                <GithubIcon className="w-4 h-4" /> github.com/hshivakumar124
              </a>
              <a href="https://www.linkedin.com/in/h-shivakumar" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm text-slate-500 hover:text-blue-400 transition-colors">
                <LinkedinIcon className="w-4 h-4" /> linkedin.com/in/h-shivakumar
              </a>
              <a href="mailto:hershiva124@gmail.com" className="flex items-center gap-2.5 text-sm text-slate-500 hover:text-slate-300 transition-colors">
                <Mail className="w-4 h-4" /> hershiva124@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-600">© {year} Shivakumar H. All rights reserved.</p>
          <p className="text-xs text-slate-700">Designed &amp; built by Shivakumar H</p>
        </div>
      </div>
    </footer>
  );
}
