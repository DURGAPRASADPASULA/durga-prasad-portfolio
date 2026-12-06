"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAgents } from "./AgentContext";
import { soundEngine } from "@/lib/soundEngine";

interface AgentRevealMediaProps {
  children: React.ReactNode;
  agent?: string;
  action?: string;
  color?: string;
  label?: string;
  delayMs?: number;
  durationMs?: number;
  className?: string;
}

export function AgentRevealMedia({
  children,
  agent = "Render",
  action = "painting...",
  color = "#6366F1",
  label = "PORTRAIT.PNG • 420×377",
  delayMs = 260,
  durationMs = 1150,
  className = "",
}: AgentRevealMediaProps) {
  const { booting, bootCycle, agentsEnabled, agentsPaused } = useAgents();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(0);
  const [badgeVisible, setBadgeVisible] = useState(false);

  // Reset reveal animation when boot replays
  useEffect(() => {
    setInView(false);
    setProgress(0);
    setBadgeVisible(false);
  }, [bootCycle]);

  // Trigger scan reveal once when portrait scrolls into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || booting) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [booting, bootCycle]);

  // Progressive top-to-bottom scan reveal driven by Render agent pointer
  useEffect(() => {
    if (!agentsEnabled) {
      setProgress(100);
      setBadgeVisible(false);
      return;
    }

    if (booting || !inView || agentsPaused) return;
    if (progress >= 100) return;

    let startDelayDone = progress > 0;
    const stepMs = 22;
    const stepPct = (100 * stepMs) / durationMs;

    const timer = window.setTimeout(
      () => {
        if (!startDelayDone) setBadgeVisible(true);
        const next = Math.min(100, progress + stepPct);
        setProgress(next);
        if (next < 100) {
          soundEngine.playScanPulse(next);
        } else {
          soundEngine.playChime("complete");
          window.setTimeout(() => setBadgeVisible(false), 450);
        }
      },
      startDelayDone ? stepMs : delayMs
    );

    return () => window.clearTimeout(timer);
  }, [
    agentsEnabled,
    agentsPaused,
    booting,
    inView,
    progress,
    delayMs,
    durationMs,
  ]);

  const effectivePct = agentsEnabled ? progress : 100;
  const isDrawing =
    agentsEnabled && !booting && inView && (progress < 100 || badgeVisible);
  // Pointer sweeps horizontally back and forth while descending vertically
  const pointerLeftPct = 28 + Math.sin((effectivePct / 100) * Math.PI * 3.5) * 26 + 20;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Wireframe bounding box + handles while Render pointer draws the photo */}
      {isDrawing && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 z-30 border border-sky-400/60 bg-sky-400/[0.02]"
        >
          <span className="absolute -top-5 left-0 inline-flex items-center gap-1.5 bg-sky-500 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-black">
            {label} • {Math.round(effectivePct)}%
          </span>
          <span className="absolute -top-1 -left-1 h-2 w-2 border border-sky-400 bg-obsidian" />
          <span className="absolute -top-1 -right-1 h-2 w-2 border border-sky-400 bg-obsidian" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-sky-400 bg-obsidian" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-sky-400 bg-obsidian" />
        </div>
      )}

      {/* Clipped image reveal */}
      <div
        style={{
          clipPath: `inset(0 0 ${Math.max(0, 100 - effectivePct)}% 0)`,
        }}
        className="relative"
      >
        {children}
      </div>

      {/* Active scanline + Render agent pointer riding the reveal edge */}
      {isDrawing && (
        <div
          aria-hidden="true"
          style={{ top: `${Math.min(96, effectivePct)}%` }}
          className="pointer-events-none absolute inset-x-0 z-40"
        >
          {progress < 100 && (
            <div
              style={{
                background: `linear-gradient(90deg, transparent, ${color}, #F04A23, transparent)`,
              }}
              className="h-[2px] w-full opacity-80 shadow-[0_0_12px_rgba(99,102,241,0.9)]"
            />
          )}

          <div
            style={{ left: `${pointerLeftPct}%` }}
            className="absolute top-0 -translate-x-1 transition-[left] duration-75"
          >
            <svg
              width="14"
              height="16"
              viewBox="0 0 14 16"
              fill="none"
              className="-translate-x-0.5 -translate-y-0.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
            >
              <path
                d="M1 1L12.5 7.5L6.8 9.2L4.6 14.5L1 1Z"
                fill={color}
                stroke="#080808"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
            <div
              style={{ backgroundColor: color }}
              className="ml-2.5 -mt-1 inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[9px] font-bold text-white shadow-lg whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
              <span>{agent}</span>
              <span className="opacity-75 font-normal">{action}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
