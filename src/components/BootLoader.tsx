"use client";

import React, { useEffect, useState } from "react";
import { Flame } from "lucide-react";
import { useAgents } from "./AgentContext";
import { soundEngine } from "@/lib/soundEngine";

const STATUS_MESSAGES = [
  "BOOTING 12 AGENTS...",
  "CALIBRATING TYPOGRAPHY...",
  "ASSEMBLING PORTFOLIO...",
];

export function BootLoader() {
  const { booting, finishBoot } = useAgents();
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    if (!booting) return;
    const interval = window.setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % STATUS_MESSAGES.length);
      soundEngine.playBootTick();
    }, 520);
    return () => window.clearInterval(interval);
  }, [booting]);

  if (!booting) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian text-white transition-opacity duration-500"
      aria-label="Loading portfolio"
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
        {/* Outer rotating dotted ring matching the reel boot loader */}
        <svg
          viewBox="0 0 120 120"
          className="h-28 w-28 animate-spin-slow text-white/30"
          fill="none"
        >
          <circle
            cx="60"
            cy="60"
            r="52"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeDasharray="3 9"
            strokeLinecap="round"
          />
          <circle
            cx="60"
            cy="60"
            r="52"
            stroke="#F04A23"
            strokeWidth="2.5"
            strokeDasharray="48 280"
            strokeLinecap="round"
          />
        </svg>

        <div className="absolute flex h-12 w-12 items-center justify-center rounded-full bg-vermilion/15 ring-1 ring-vermilion/40">
          <Flame className="h-6 w-6 text-vermilion animate-pulse" />
        </div>
      </div>

      <p className="mt-6 font-mono text-xs tracking-[0.28em] text-neutral-400">
        {STATUS_MESSAGES[msgIndex]}
      </p>

      <button
        type="button"
        onClick={finishBoot}
        className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-600 hover:text-neutral-300 transition-colors"
      >
        [ SKIP ]
      </button>
    </div>
  );
}
