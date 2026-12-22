"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { RevealFrame } from "./RevealFrame";

export function StackMarqueeSection() {
  const repeated = [...PORTFOLIO_DATA.stackList, ...PORTFOLIO_DATA.stackList];

  return (
    <section
      id="stack"
      className="relative overflow-hidden border-y border-white/15 bg-white/[0.025] py-14 sm:py-16 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <RevealFrame tag="TECH_MARQUEE" agentName="Motion">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-vermilion">
              STACK I BUILD WITH
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              {PORTFOLIO_DATA.stackList.length} TOOLS • CODE TO DEPLOY
            </span>
          </div>
        </RevealFrame>
      </div>

      <div className="relative w-full overflow-hidden border-y border-white/15 bg-white/[0.03] py-6 backdrop-blur-md">
        <div className="animate-marquee flex items-center gap-8">
          {repeated.map((tool, index) => (
            <div key={`${tool}-${index}`} className="flex items-center gap-8">
              <span className="font-display text-3xl sm:text-5xl tracking-wide text-neutral-200 uppercase whitespace-nowrap hover:text-vermilion transition-colors">
                {tool}
              </span>
              <span className="text-vermilion text-xl select-none">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
