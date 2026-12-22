"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Award,
  Check,
  Code2,
  Copy,
  Github,
  Instagram,
  Mail,
  Phone,
  Send,
  Terminal,
  X,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { RevealFrame } from "./RevealFrame";
import { useAgents } from "./AgentContext";
import { AgentTypeText } from "./AgentTypeText";
import { soundEngine } from "@/lib/soundEngine";

const CLUSTER_CURSORS = [
  { name: "Ship", color: "#F04A23", textDark: false, pos: "top-2 left-6" },
  { name: "Copy", color: "#14B8A6", textDark: true, pos: "top-0 right-8" },
  { name: "Motion", color: "#EC4899", textDark: false, pos: "bottom-2 left-4" },
  { name: "Verify", color: "#84CC16", textDark: true, pos: "bottom-0 right-6" },
  {
    name: "Palette",
    color: "#EAB308",
    textDark: true,
    pos: "top-1/2 -translate-y-1/2 -left-2",
  },
  {
    name: "Deploy",
    color: "#3B82F6",
    textDark: false,
    pos: "top-1/2 -translate-y-1/2 -right-2",
  },
];

export function ContactFooterSection() {
  const { notify } = useAgents();
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [senderName, setSenderName] = useState("");
  const [messageText, setMessageText] = useState("");

  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      soundEngine.playChime("complete");
      setCopiedKey(label);
      notify(`Copied ${label}: ${value}`);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      soundEngine.playUiClick();
      notify(`${label}: ${value}`);
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      messageText.trim() || "Hi Durga Prasad, I saw your portfolio and would love to connect!"
    );
    window.location.href = `mailto:${PORTFOLIO_DATA.contact.email}?subject=${subject}&body=${body}`;
    notify("Opening email client...");
    setContactOpen(false);
  };

  return (
    <footer id="contact" className="relative pt-20 pb-28 sm:pt-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <RevealFrame tag="CONTACT_FOOTER" agentName="Ship">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left: Frosted Glass Headline + CTA */}
            <div className="glass-panel lg:col-span-4 rounded-3xl p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-vermilion">
                CONTACT
              </p>

              <h2 className="mt-2 font-display text-5xl sm:text-6xl leading-[0.9] tracking-tight text-white uppercase">
                <AgentTypeText
                  text="LET'S WORK"
                  agent="Copy"
                  action="typing..."
                  color="#14B8A6"
                  textDark
                  speedMs={30}
                />
                <span className="block text-vermilion">
                  <AgentTypeText
                    text="TOGETHER."
                    agent="Ship"
                    action="typing..."
                    color="#F04A23"
                    textDark={false}
                    delayMs={320}
                    speedMs={30}
                  />
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-300">
                {PORTFOLIO_DATA.contact.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playUiClick();
                    setContactOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-vermilion px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-vermilion-bright shadow-[0_8px_28px_rgba(240,74,35,0.45)]"
                >
                  <span>EMAIL ME</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    copyText(PORTFOLIO_DATA.contact.phone, "MOBILE");
                    window.location.href = `tel:${PORTFOLIO_DATA.contact.phone}`;
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-neutral-100 backdrop-blur-md transition-all hover:border-vermilion/60 hover:bg-white/[0.12] hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-vermilion" />
                  <span>CALL</span>
                </button>
              </div>
            </div>

            {/* Center: Contact & Competitive Programming Links */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PORTFOLIO_DATA.contact.links.map((item) => {
                const Icon =
                  item.kind === "email"
                    ? Mail
                    : item.kind === "phone"
                    ? Phone
                    : item.kind === "github"
                    ? Github
                    : item.kind === "instagram"
                    ? Instagram
                    : item.kind === "leetcode"
                    ? Code2
                    : item.kind === "codechef"
                    ? Terminal
                    : Award;
                const isExternal = item.href.startsWith("http");

                return (
                  <div
                    key={item.label}
                    className="glass-card group flex items-center justify-between gap-2 rounded-xl p-3.5 transition-all hover:border-vermilion/50 hover:bg-white/[0.08]"
                  >
                    <a
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer" : undefined}
                      className="flex min-w-0 flex-1 items-start gap-3"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-neutral-200 group-hover:border-vermilion/50 group-hover:text-vermilion transition-colors">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                          {item.label}
                        </div>
                        <div className="mt-0.5 truncate text-xs sm:text-[13px] font-medium text-neutral-200 group-hover:text-white">
                          {item.value}
                        </div>
                      </div>
                    </a>

                    {item.copyValue && (
                      <button
                        type="button"
                        aria-label={`Copy ${item.label}`}
                        title={`Copy ${item.label}`}
                        onClick={() => copyText(item.copyValue!, item.label)}
                        className="shrink-0 rounded-md border border-white/10 p-1.5 text-neutral-400 hover:border-vermilion/50 hover:text-white transition-colors"
                      >
                        {copiedKey === item.label ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right: "SHIP IT FOR REAL." + animated cursor cluster */}
            <div className="lg:col-span-3 flex flex-col items-start lg:items-end">
              <div className="text-left lg:text-right">
                <h3 className="font-display text-3xl sm:text-4xl leading-[0.92] text-white uppercase">
                  SHIP IT
                  <span className="block text-vermilion">FOR REAL.</span>
                </h3>
              </div>

              <div className="glass-card relative mt-6 flex h-36 w-64 items-center justify-center rounded-2xl">
                {CLUSTER_CURSORS.map((c, idx) => (
                  <span
                    key={c.name}
                    style={{
                      backgroundColor: c.color,
                      animationDelay: `${idx * 0.4}s`,
                    }}
                    className={`animate-agent-float absolute ${c.pos} rounded px-2 py-0.5 font-mono text-[9px] font-bold shadow-lg ${
                      c.textDark ? "text-neutral-950" : "text-white"
                    }`}
                  >
                    {c.name}
                  </span>
                ))}

                <a
                  href={PORTFOLIO_DATA.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-vermilion px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_24px_rgba(240,74,35,0.5)] hover:bg-vermilion-bright transition-transform hover:scale-105"
                >
                  <span>GITHUB</span>
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </RevealFrame>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
          <span>© 2026 {PORTFOLIO_DATA.fullName}</span>
          <span>MALLA REDDY UNIVERSITY • BHAINSA, TELANGANA</span>
        </div>
      </div>

      {/* Quick Contact Modal */}
      {contactOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="glass-panel w-full max-w-md rounded-3xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-vermilion">
                  DIRECT MESSAGE
                </p>
                <h3
                  id="contact-modal-title"
                  className="mt-1 font-display text-3xl text-white uppercase"
                >
                  REACH DURGA PRASAD
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close contact dialog"
                onClick={() => setContactOpen(false)}
                className="rounded-lg border border-white/10 p-2 text-neutral-400 hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => copyText(PORTFOLIO_DATA.contact.email, "EMAIL")}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] text-neutral-200 hover:border-vermilion/50"
              >
                <Copy className="h-3 w-3 text-vermilion" />
                <span>COPY EMAIL</span>
              </button>
              <button
                type="button"
                onClick={() => copyText(PORTFOLIO_DATA.contact.phone, "MOBILE")}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] text-neutral-200 hover:border-vermilion/50"
              >
                <Copy className="h-3 w-3 text-vermilion" />
                <span>COPY {PORTFOLIO_DATA.contact.phone}</span>
              </button>
            </div>

            <form onSubmit={handleComposeSubmit} className="mt-5 space-y-3">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  Your Name
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1 w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-vermilion focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
                  Message
                </label>
                <textarea
                  rows={3}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Hi Durga Prasad, let's collaborate on..."
                  className="mt-1 w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-sm text-white placeholder:text-neutral-600 focus:border-vermilion focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-vermilion px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-vermilion-bright"
              >
                <Send className="h-3.5 w-3.5" />
                <span>OPEN IN MAIL APP</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
}
