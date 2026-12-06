"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAgents } from "./AgentContext";
import { soundEngine } from "@/lib/soundEngine";

interface AgentTypeTextProps {
  text: string;
  agent?: string;
  action?: string;
  color?: string;
  textDark?: boolean;
  delayMs?: number;
  speedMs?: number;
  stepChars?: number;
  className?: string;
  showOutline?: boolean;
}

export function AgentTypeText({
  text,
  agent = "Copy",
  action = "typing...",
  color = "#14B8A6",
  textDark = true,
  delayMs = 0,
  speedMs = 24,
  stepChars = 1,
  soundVariant,
  className = "",
  showOutline = true,
}: AgentTypeTextProps & { soundVariant?: "display" | "body" | "accent" }) {
  const { booting, bootCycle, agentsEnabled, agentsPaused } = useAgents();
  const containerRef = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [badgeVisible, setBadgeVisible] = useState(false);

  // Reset typing animation when boot replays
  useEffect(() => {
    setInView(false);
    setCharCount(0);
    setBadgeVisible(false);
  }, [bootCycle]);

  // Trigger once when element scrolls into view (after BootLoader exits)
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

  // Progressive typing driven by agent pointer
  useEffect(() => {
    if (!agentsEnabled) {
      setCharCount(text.length);
      setBadgeVisible(false);
      return;
    }

    if (booting || !inView || agentsPaused) return;
    if (charCount >= text.length) return;

    const wait = charCount === 0 ? delayMs : speedMs;
    const timer = window.setTimeout(() => {
      if (charCount === 0) {
        setBadgeVisible(true);
        if (showOutline) soundEngine.playFrameSnap();
      }
      const next = Math.min(text.length, charCount + stepChars);
      const chunk = text.slice(charCount, next);
      if (chunk.trim().length > 0) {
        const inferredVariant =
          soundVariant ??
          (agent === "Typeset" || agent === "Ship"
            ? "display"
            : agent === "Palette" || agent === "Scout"
            ? "accent"
            : "body");
        soundEngine.playTypeKey(inferredVariant);
      }
      setCharCount(next);
      if (next >= text.length) {
        window.setTimeout(() => setBadgeVisible(false), 420);
      }
    }, wait);

    return () => window.clearTimeout(timer);
  }, [
    agentsEnabled,
    agentsPaused,
    booting,
    inView,
    charCount,
    text.length,
    delayMs,
    speedMs,
    stepChars,
  ]);

  const isTyping =
    agentsEnabled && !booting && inView && (charCount < text.length || badgeVisible);
  const displayed = agentsEnabled ? text.slice(0, charCount) : text;

  return (
    <span
      ref={containerRef}
      className={`relative inline-block ${
        showOutline && isTyping
          ? "outline outline-1 outline-sky-400/55 bg-sky-400/[0.03] rounded-[2px]"
          : ""
      } ${className}`}
    >
      {/* Ghost full text preserves layout geometry with zero CLS */}
      <span className="invisible select-none" aria-hidden="true">
        {text}
      </span>

      {/* Live typed overlay with pointer riding right on the active caret */}
      <span className="absolute inset-0">
        {displayed}
        {isTyping && (
          <span className="relative inline-block w-0 align-baseline">
            <span
              style={{ backgroundColor: color }}
              className="inline-block h-[0.95em] w-[2px] translate-y-[0.1em] animate-pulse"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0.5 top-full z-40 mt-0.5 select-none whitespace-nowrap"
            >
              <svg
                width="13"
                height="15"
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
              <span
                style={{ backgroundColor: color }}
                className={`ml-2.5 -mt-1 inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none tracking-normal shadow-lg ${
                  textDark ? "text-neutral-950" : "text-white"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-75" />
                <span>{agent}</span>
                <span className="opacity-75 font-normal">{action}</span>
              </span>
            </span>
          </span>
        )}
      </span>
    </span>
  );
}
