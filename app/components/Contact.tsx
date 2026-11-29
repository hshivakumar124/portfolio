"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: "easeOut" }} className={className}>
      {children}
    </motion.div>
  );
}

type FormState = "idle" | "loading" | "success" | "error";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const FORMSPREE_ENDPOINT =
  FORMSPREE_ID && FORMSPREE_ID !== "your_form_id_here"
    ? `https://formspree.io/f/${FORMSPREE_ID}`
    : "";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [state, setState] = useState<FormState>("idle");

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email address.";
    if (!form.subject.trim()) e.subject = "Subject is required.";
    if (!form.message.trim()) e.message = "Message is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name as keyof typeof form]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (!FORMSPREE_ENDPOINT) {
      // No endpoint configured — show instruction
      setState("error");
      return;
    }

    setState("loading");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setState("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-[#0a0e1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">06 / Contact</span>
            <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">Get in Touch</h2>
          <p className="mt-3 text-slate-400 max-w-lg">
            Open to internship opportunities, interesting projects, and conversations about technology. Feel free to reach out.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left — info */}
          <div className="lg:col-span-2 space-y-6">
            <FadeIn delay={0.1}>
              <div className="space-y-4">
                <ContactLink
                  icon={Mail}
                  label="Email"
                  value="hershiva124@gmail.com"
                  href="mailto:hershiva124@gmail.com"
                  color="blue"
                />
                <ContactLink
                  icon={GithubIcon}
                  label="GitHub"
                  value="github.com/hshivakumar124"
                  href="https://github.com/hshivakumar124"
                  color="slate"
                />
                <ContactLink
                  icon={LinkedinIcon}
                  label="LinkedIn"
                  value="linkedin.com/in/h-shivakumar"
                  href="https://www.linkedin.com/in/h-shivakumar"
                  color="blue"
                />
              </div>
            </FadeIn>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-3">
            <FadeIn delay={0.15}>
              <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-8">
                {state === "success" ? (
                  <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
                    <CheckCircle2 className="w-12 h-12 text-green-400" />
                    <h3 className="text-lg font-semibold text-slate-100">Message sent!</h3>
                    <p className="text-sm text-slate-400">Thanks for reaching out. I&apos;ll get back to you as soon as possible.</p>
                    <button onClick={() => setState("idle")} className="mt-2 text-sm text-blue-400 hover:underline">
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Name" name="name" type="text" value={form.name} onChange={handleChange} error={errors.name} placeholder="Your name" />
                      <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="your@email.com" />
                    </div>
                    <Field label="Subject" name="subject" type="text" value={form.subject} onChange={handleChange} error={errors.subject} placeholder="What's this about?" />
                    <Field label="Message" name="message" type="textarea" value={form.message} onChange={handleChange} error={errors.message} placeholder="Your message…" />

                    {state === "error" && !FORMSPREE_ENDPOINT && (
                      <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>
                          Contact form is not configured yet. Set <code className="font-mono bg-amber-500/10 px-1 rounded">NEXT_PUBLIC_FORMSPREE_ID</code> in your <code className="font-mono bg-amber-500/10 px-1 rounded">.env.local</code> to enable submissions. For now, please email directly at{" "}
                          <a href="mailto:hershiva124@gmail.com" className="underline">hershiva124@gmail.com</a>.
                        </span>
                      </div>
                    )}
                    {state === "error" && FORMSPREE_ENDPOINT && (
                      <div className="flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        Something went wrong. Please try again or email directly.
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={state === "loading"}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-200 hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                    >
                      {state === "loading" ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label, name, type, value, onChange, error, placeholder,
}: {
  label: string;
  name: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  placeholder?: string;
}) {
  const base =
    "w-full bg-slate-800/40 border rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50";
  const cls = error
    ? `${base} border-red-500/50 focus:border-red-500/50`
    : `${base} border-slate-700 focus:border-blue-500/50`;

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</label>
      {type === "textarea" ? (
        <textarea name={name} value={value} onChange={onChange} placeholder={placeholder} rows={5} className={`${cls} resize-none`} />
      ) : (
        <input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} className={cls} />
      )}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

function ContactLink({
  icon: Icon, label, value, href, color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string;
  color: "blue" | "slate";
}) {
  const c = color === "blue" ? "border-blue-500/30 bg-blue-500/5 text-blue-400" : "border-slate-700 bg-slate-800/40 text-slate-400";
  return (
    <a
      href={href}
      target={href.startsWith("mailto") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="flex items-center gap-4 p-4 rounded-xl border glass hover:brightness-110 transition-all duration-200 group"
    >
      <div className={`p-2.5 rounded-lg border ${c} shrink-0`}>
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">{label}</p>
        <p className="text-sm text-slate-300 group-hover:text-slate-100 transition-colors font-medium">{value}</p>
      </div>
    </a>
  );
}
