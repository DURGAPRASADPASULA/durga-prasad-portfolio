"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { RevealFrame } from "./RevealFrame";
import { AgentTypeText } from "./AgentTypeText";
import { useAgents } from "./AgentContext";

export function TrackRecordSection() {
  const { projects } = useAgents();
  const liveTitles = projects
    .filter((p) => Boolean(p.liveUrl))
    .map((p) => p.repoName.toUpperCase())
    .join(" & ");

  const trackItems = PORTFOLIO_DATA.trackRecord.items.map((item) =>
    item.badge === "LIVE" && liveTitles
      ? { ...item, subtitle: `${liveTitles}  |  DEPLOYED LIVE ON VERCEL` }
      : item
  );
  return (
    <section
      id="about"
      className="relative border-b border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Track Record headline + big featured metric */}
          <div className="lg:col-span-5">
            <RevealFrame tag="TRACK_RECORD" agentName="Scout">
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-vermilion">
                TRACK RECORD
              </p>

              <h2 className="mt-2 font-display text-5xl sm:text-6xl leading-[0.9] tracking-tight text-white uppercase">
                <AgentTypeText
                  text="LEARNING FAST."
                  agent="Typeset"
                  action="typing..."
                  color="#10B981"
                  textDark
                  speedMs={28}
                />
                <span className="block text-vermilion">
                  <AgentTypeText
                    text="SHIPPING REAL."
                    agent="Ship"
                    action="typing..."
                    color="#F04A23"
                    textDark={false}
                    delayMs={380}
                    speedMs={28}
                  />
                </span>
              </h2>

              <div className="mt-8">
                <div className="font-display text-7xl sm:text-8xl leading-none text-vermilion">
                  {`${String(projects.length).padStart(2, "0")}.`}
                </div>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-300">
                  <AgentTypeText
                    text={PORTFOLIO_DATA.trackRecord.featuredCaption}
                    agent="Copy"
                    action="typing..."
                    color="#14B8A6"
                    textDark
                    delayMs={550}
                    speedMs={15}
                    stepChars={3}
                  />
                </p>
              </div>
              </div>
            </RevealFrame>
          </div>

          {/* Right column: Timeline rows in frosted glass card */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <RevealFrame tag="TIMELINE_ROWS" agentName="Verify" delayMs={120}>
              <div className="glass-panel divide-y divide-white/10 rounded-3xl px-6 py-2 sm:px-8">
                {trackItems.map((item) => (
                  <div
                    key={item.title}
                    className="group flex items-center justify-between gap-6 py-5 transition-colors hover:bg-white/[0.04] px-3 -mx-3 rounded-xl"
                  >
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-vermilion transition-colors">
                        <AgentTypeText
                          text={item.title}
                          agent="Verify"
                          action="row"
                          color="#84CC16"
                          textDark
                          delayMs={200}
                          speedMs={18}
                          stepChars={2}
                          showOutline={false}
                        />
                      </h3>
                      <p className="mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                        {item.subtitle}
                      </p>
                    </div>

                    <span className="shrink-0 font-display text-2xl sm:text-3xl tracking-wide text-vermilion">
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>
            </RevealFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
