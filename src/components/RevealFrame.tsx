"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAgents } from "./AgentContext";

interface RevealFrameProps {
  children: React.ReactNode;
  tag?: string;
  agentName?: string;
  className?: string;
  delayMs?: number;
}

export function RevealFrame({
  children,
  tag = "SECTION",
  agentName = "Layout",
  className = "",
  delayMs = 0,
}: RevealFrameProps) {
  const { agentsEnabled } = useAgents();
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [showWireframe, setShowWireframe] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let showTimer: number | null = null;
    let hideTimer: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            showTimer = window.setTimeout(() => {
              setRevealed(true);
              if (agentsEnabled) {
                setShowWireframe(true);
                hideTimer = window.setTimeout(
                  () => setShowWireframe(false),
                  1100
                );
              }
            }, delayMs);
          } else {
            if (showTimer) window.clearTimeout(showTimer);
            if (hideTimer) window.clearTimeout(hideTimer);
            setRevealed(false);
            setShowWireframe(false);
          }
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => {
      if (showTimer) window.clearTimeout(showTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
      observer.disconnect();
    };
  }, [agentsEnabled, delayMs]);

  const isVisible = !agentsEnabled || revealed;

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
    >
      {/* Transient Figma-like wireframe bounding box during agent assembly */}
      {agentsEnabled && showWireframe && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 z-20 border border-sky-400/50 bg-sky-400/[0.02]"
        >
          <span className="absolute -top-5 left-0 inline-flex items-center gap-1.5 bg-sky-500 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-black">
            {agentName} • {tag}
          </span>
          <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-sky-400 bg-obsidian" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-sky-400 bg-obsidian" />
          <span className="absolute -top-1 -right-1 h-2 w-2 border border-sky-400 bg-obsidian" />
        </div>
      )}
      {children}
    </div>
  );
}
