"use client";

import React, { useEffect, useState } from "react";
import { useAgents } from "./AgentContext";

interface AgentCursorSpec {
  id: string;
  label: string;
  task: string;
  color: string;
  textDark?: boolean;
  baseX: number;
  baseY: number;
  dx: number;
  dy: number;
  speedMs: number;
}

const AGENTS: AgentCursorSpec[] = [
  { id: "palette", label: "Palette", task: "#F04A23", color: "#EAB308", textDark: true, baseX: 14, baseY: 56, dx: 9, dy: 7, speedMs: 3600 },
  { id: "typeset", label: "Typeset", task: "Anton 72", color: "#10B981", textDark: true, baseX: 24, baseY: 78, dx: 11, dy: -8, speedMs: 4100 },
  { id: "layout", label: "Layout", task: "12-col", color: "#3B82F6", baseX: 66, baseY: 26, dx: -8, dy: 9, speedMs: 3800 },
  { id: "scout", label: "Scout", task: "scanning", color: "#0EA5E9", textDark: true, baseX: 10, baseY: 74, dx: 12, dy: -6, speedMs: 4400 },
  { id: "motion", label: "Motion", task: "ease-out", color: "#EC4899", baseX: 74, baseY: 54, dx: -10, dy: 8, speedMs: 3500 },
  { id: "render", label: "Render", task: "60fps", color: "#6366F1", baseX: 52, baseY: 46, dx: 8, dy: -9, speedMs: 4200 },
  { id: "copy", label: "Copy", task: "typing...", color: "#14B8A6", textDark: true, baseX: 34, baseY: 40, dx: 10, dy: 6, speedMs: 3700 },
  { id: "ship", label: "Ship", task: "prod", color: "#F04A23", baseX: 46, baseY: 64, dx: -7, dy: -7, speedMs: 3900 },
  { id: "grid", label: "Grid", task: "gap-6", color: "#8B5CF6", baseX: 82, baseY: 36, dx: -9, dy: 10, speedMs: 4500 },
  { id: "verify", label: "Verify", task: "a11y", color: "#84CC16", textDark: true, baseX: 84, baseY: 72, dx: -11, dy: -6, speedMs: 4000 },
  { id: "polish", label: "Polish", task: "rim-fx", color: "#F43F5E", baseX: 58, baseY: 78, dx: 9, dy: -8, speedMs: 4300 },
  { id: "deploy", label: "Deploy", task: "vercel", color: "#F59E0B", textDark: true, baseX: 38, baseY: 22, dx: 8, dy: 9, speedMs: 4600 },
];

export function AgentCursorsLayer() {
  const { booting, agentsEnabled, agentsPaused } = useAgents();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!agentsEnabled || agentsPaused || booting) return;
    const interval = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, 2200);
    return () => window.clearInterval(interval);
  }, [agentsEnabled, agentsPaused, booting]);

  if (!agentsEnabled || booting) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    >
      {AGENTS.map((agent, idx) => {
        const phase = (tick + idx * 2) % 4;
        const offsetX =
          phase === 0 ? 0 : phase === 1 ? agent.dx : phase === 2 ? -agent.dx * 0.6 : agent.dx * 0.4;
        const offsetY =
          phase === 0 ? 0 : phase === 1 ? agent.dy : phase === 2 ? agent.dy * 0.5 : -agent.dy * 0.8;

        const leftPct = Math.min(90, Math.max(4, agent.baseX + offsetX));
        const topPct = Math.min(86, Math.max(10, agent.baseY + offsetY));

        // Hide half the cursors on small screens so mobile stays clean
        const responsiveVisibility = idx >= 6 ? "hidden md:block" : "block";

        return (
          <div
            key={agent.id}
            style={{
              left: `${leftPct}%`,
              top: `${topPct}%`,
              transitionDuration: agentsPaused ? "0ms" : `${agent.speedMs}ms`,
            }}
            className={`${responsiveVisibility} absolute transition-all ease-in-out opacity-85`}
          >
            {/* Pointer arrow */}
            <svg
              width="14"
              height="16"
              viewBox="0 0 14 16"
              fill="none"
              className="-translate-x-1 -translate-y-1 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
            >
              <path
                d="M1 1L12.5 7.5L6.8 9.2L4.6 14.5L1 1Z"
                fill={agent.color}
                stroke="#080808"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>

            {/* Colored pill tag */}
            <div
              style={{ backgroundColor: agent.color }}
              className={`ml-2.5 -mt-1 inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold shadow-[0_4px_14px_rgba(0,0,0,0.55)] ${
                agent.textDark ? "text-neutral-950" : "text-white"
              }`}
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-current opacity-70" />
              <span>{agent.label}</span>
              <span className="opacity-70 hidden lg:inline">{agent.task}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
