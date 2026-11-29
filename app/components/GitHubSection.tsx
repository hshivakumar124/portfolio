"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { ExternalLink, BookOpen, Star } from "lucide-react";
import { GithubIcon } from "./Icons";

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: "easeOut" }} className={className}>
      {children}
    </motion.div>
  );
}

type GHRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
};

type GHProfile = {
  public_repos: number;
  followers: number;
  following: number;
  name: string | null;
};

const USERNAME = "hshivakumar124";

const langColor: Record<string, string> = {
  Python: "bg-blue-400",
  JavaScript: "bg-yellow-400",
  TypeScript: "bg-blue-500",
  HTML: "bg-orange-400",
  CSS: "bg-pink-400",
  Java: "bg-orange-600",
  Solidity: "bg-gray-400",
  "Jupyter Notebook": "bg-orange-300",
};

export default function GitHubSection() {
  const [profile, setProfile] = useState<GHProfile | null>(null);
  const [repos, setRepos] = useState<GHRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const headers: HeadersInit = { Accept: "application/vnd.github+json" };

    Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`, { headers }).then((r) => r.json()),
      fetch(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=6`, { headers }).then((r) => r.json()),
    ])
      .then(([profileData, repoData]) => {
        if (profileData.message || !Array.isArray(repoData)) throw new Error("API error");
        setProfile(profileData as GHProfile);
        setRepos((repoData as GHRepo[]).filter((r) => !r.fork).slice(0, 6));
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="github" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">05 / GitHub</span>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">GitHub Activity</h2>
        </FadeIn>

        {loading && (
          <div className="flex items-center gap-3 text-slate-500 text-sm">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            Loading GitHub data…
          </div>
        )}

        {error && !loading && (
          <FadeIn>
            <div className="rounded-2xl border border-slate-800 bg-[#111827] p-8 text-center space-y-4">
              <GithubIcon className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-slate-400">GitHub data could not be loaded right now.</p>
              <a
                href={`https://github.com/${USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-slate-100 text-sm font-medium transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                View GitHub Profile
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </FadeIn>
        )}

        {!loading && !error && profile && (
          <div className="space-y-8">
            {/* Profile stats */}
            <FadeIn>
              <div className="flex flex-wrap items-center gap-6 p-6 rounded-2xl border border-slate-800 bg-[#111827]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg">
                    {USERNAME.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-100">{profile.name || USERNAME}</p>
                    <a href={`https://github.com/${USERNAME}`} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:underline">
                      github.com/{USERNAME}
                    </a>
                  </div>
                </div>
                <div className="flex flex-wrap gap-6 ml-auto">
                  <Stat label="Public Repos" value={profile.public_repos} />
                  <Stat label="Followers" value={profile.followers} />
                  <Stat label="Following" value={profile.following} />
                </div>
              </div>
            </FadeIn>

            {/* Repos grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.map((repo, i) => (
                <FadeIn key={repo.id} delay={i * 0.06}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full p-5 rounded-xl border border-slate-800 bg-[#111827] hover:border-slate-700 hover:bg-slate-800/50 transition-all duration-200 group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-slate-500" />
                        <span className="text-sm font-semibold text-blue-400 group-hover:text-blue-300 transition-colors truncate">
                          {repo.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500 shrink-0">
                        <Star className="w-3.5 h-3.5" />
                        {repo.stargazers_count}
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">
                      {repo.description || "No description provided."}
                    </p>
                    {repo.language && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <span className={`w-2.5 h-2.5 rounded-full ${langColor[repo.language] || "bg-slate-500"}`} />
                        {repo.language}
                      </div>
                    )}
                  </a>
                </FadeIn>
              ))}
            </div>

            {/* Full profile CTA */}
            <FadeIn delay={0.3}>
              <div className="text-center">
                <a
                  href={`https://github.com/${USERNAME}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-slate-100 text-sm font-medium transition-all duration-200 hover:bg-slate-800/60"
                >
                  <GithubIcon className="w-4 h-4" />
                  View Full GitHub Profile
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </FadeIn>
          </div>
        )}
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="text-center">
      <p className="text-2xl font-bold text-slate-100">{value}</p>
      <p className="text-xs text-slate-500 mt-0.5">{label}</p>
    </div>
  );
}
