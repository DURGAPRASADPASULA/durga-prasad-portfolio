"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { RevealFrame } from "./RevealFrame";
import { AgentTypeText } from "./AgentTypeText";
import { AgentRevealMedia } from "./AgentRevealMedia";
import { useAgents } from "./AgentContext";

export function HeroSection() {
  const { projects } = useAgents();
  const liveCount = projects.filter((p) => Boolean(p.liveUrl)).length;
  const heroStats = [
    {
      value: String(projects.length).padStart(2, "0"),
      label: "FEATURED REPOS",
    },
    {
      value: String(liveCount).padStart(2, "0"),
      label: "LIVE ON VERCEL",
    },
    PORTFOLIO_DATA.heroStats[2],
  ];
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden border-b border-white/10 pt-24 pb-16 sm:pt-28"
    >
      {/* Giant vermilion "PORTFOLIO" backdrop watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-14 sm:top-10 flex justify-center overflow-hidden select-none"
      >
        <span className="font-display text-[22vw] sm:text-[20vw] lg:text-[18.5vw] leading-[0.82] tracking-tight text-vermilion uppercase">
          {PORTFOLIO_DATA.backdropWord}
        </span>
      </div>

      {/* Foreground 3-column hero layout */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 pt-12 sm:pt-20 lg:pt-24">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left column: Frosted Glass Intro, Name, Role, Bio, CTA */}
          <div className="lg:col-span-5 relative z-20">
            <RevealFrame tag="HERO_COPY" agentName="Copy">
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <p className="font-script text-3xl sm:text-4xl text-white/95 -mb-1">
                <AgentTypeText
                  text={PORTFOLIO_DATA.greeting}
                  agent="Script"
                  action="writing..."
                  color="#EAB308"
                  textDark
                  speedMs={35}
                  showOutline={false}
                />
              </p>

              <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.5rem] leading-[0.9] tracking-tight text-white uppercase">
                <span className="block">
                  <AgentTypeText
                    text={PORTFOLIO_DATA.firstName}
                    agent="Typeset"
                    action="display..."
                    color="#10B981"
                    textDark
                    delayMs={180}
                    speedMs={40}
                  />
                </span>
                <span className="block">
                  <AgentTypeText
                    text={PORTFOLIO_DATA.lastName}
                    agent="Typeset"
                    action="typing..."
                    color="#10B981"
                    textDark
                    delayMs={420}
                    speedMs={34}
                  />
                </span>
              </h1>

              <p className="mt-4 font-display text-xl sm:text-2xl tracking-wide text-vermilion uppercase">
                <AgentTypeText
                  text={PORTFOLIO_DATA.role}
                  agent="Palette"
                  action="#F04A23"
                  color="#F04A23"
                  textDark={false}
                  delayMs={780}
                  speedMs={20}
                  stepChars={2}
                />
              </p>

              <p className="mt-3 max-w-md text-sm sm:text-[15px] leading-relaxed text-neutral-300">
                <AgentTypeText
                  text={PORTFOLIO_DATA.bio}
                  agent="Copy"
                  action="typing..."
                  color="#14B8A6"
                  textDark
                  delayMs={980}
                  speedMs={16}
                  stepChars={3}
                />
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-xl bg-vermilion px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-vermilion-bright hover:translate-y-[-1px] shadow-[0_8px_28px_rgba(240,74,35,0.45)]"
                >
                  <span>{PORTFOLIO_DATA.ctaText}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={PORTFOLIO_DATA.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-neutral-100 backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/[0.12] hover:text-white"
                >
                  GITHUB
                </a>

                <a
                  href={PORTFOLIO_DATA.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-neutral-100 backdrop-blur-md transition-all hover:border-vermilion/60 hover:bg-white/[0.12] hover:text-white"
                >
                  INSTAGRAM
                </a>
              </div>

              <p className="mt-6 font-mono text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
                {PORTFOLIO_DATA.availability}
              </p>
              </div>
            </RevealFrame>
          </div>

          {/* Center column: Full-color cutout portrait animated in by Render pointer */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-center">
            <AgentRevealMedia
              agent="Render"
              action="painting..."
              color="#6366F1"
              label="PORTRAIT.PNG"
              delayMs={240}
              durationMs={1150}
            >
              <div className="relative w-72 sm:w-80 md:w-96 lg:w-[420px]">
                {/* Subtle ambient rim glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-6 bottom-12 rounded-full bg-vermilion/10 blur-3xl"
                />
                <img
                  src={PORTFOLIO_DATA.portraitSrc}
                  alt={PORTFOLIO_DATA.fullName}
                  className="relative z-10 w-full h-auto object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.9)]"
                />
                {/* Soft bottom vignette so chest blends cleanly into #080808 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent"
                />
              </div>
            </AgentRevealMedia>
          </div>

          {/* Right column: Stacked frosted glass stat cards */}
          <div className="lg:col-span-2 flex flex-row justify-between gap-4 lg:flex-col lg:items-end lg:justify-end lg:gap-4 lg:pb-2">
            {heroStats.map((stat, i) => (
              <RevealFrame
                key={stat.label}
                tag={`STAT_0${i + 1}`}
                agentName="Palette"
                delayMs={150 + i * 80}
              >
                <div className="glass-card rounded-2xl px-4 py-3 text-left lg:text-right lg:min-w-[146px]">
                  <div className="font-display text-4xl sm:text-5xl leading-none text-vermilion">
                    <AgentTypeText
                      text={stat.value}
                      agent="Scout"
                      action="stat"
                      color="#0EA5E9"
                      textDark
                      delayMs={500 + i * 240}
                      speedMs={65}
                      showOutline={false}
                    />
                  </div>
                  <div className="mt-1 font-mono text-[10px] tracking-[0.18em] text-neutral-300 uppercase">
                    {stat.label}
                  </div>
                </div>
              </RevealFrame>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
