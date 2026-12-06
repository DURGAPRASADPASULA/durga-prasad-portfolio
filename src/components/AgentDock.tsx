"use client";

import React from "react";
import {
  Pause,
  Play,
  Power,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useAgents } from "./AgentContext";

export function AgentDock() {
  const {
    agentsEnabled,
    agentsPaused,
    soundEnabled,
    audioUnlocked,
    toggleAgents,
    togglePause,
    toggleSound,
    stopAgents,
    replayBoot,
  } = useAgents();

  const showPlayIcon = agentsPaused || !agentsEnabled;

  return (
    <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2">
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#111111]/90 px-3 py-1.5 backdrop-blur-md shadow-[0_10px_35px_rgba(0,0,0,0.8)]">
        {/* Live status indicator */}
        <div className="flex items-center gap-2 px-1.5">
          <span
            className={`h-2 w-2 rounded-full ${
              !agentsEnabled
                ? "bg-neutral-600"
                : agentsPaused
                ? "bg-amber-400"
                : "bg-emerald-400 animate-pulse"
            }`}
          />
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-neutral-200 whitespace-nowrap">
            {!agentsEnabled
              ? "AGENTS STOPPED"
              : agentsPaused
              ? "12 AGENTS PAUSED"
              : "12 AGENTS LIVE"}
          </span>
        </div>

        <span className="h-3.5 w-px bg-white/15" />

        {/* Pause / Play */}
        <button
          type="button"
          onClick={togglePause}
          aria-label={showPlayIcon ? "Resume agents" : "Pause agents"}
          title={showPlayIcon ? "Resume agents" : "Pause agents"}
          className="flex h-6 w-6 items-center justify-center rounded-full text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          {showPlayIcon ? (
            <Play className="h-3 w-3" />
          ) : (
            <Pause className="h-3 w-3" />
          )}
        </button>

        {/* Replay boot sequence */}
        <button
          type="button"
          onClick={replayBoot}
          aria-label="Replay boot sequence"
          title="Replay boot & sound"
          className="flex h-6 w-6 items-center justify-center rounded-full text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          <RotateCcw className="h-3 w-3" />
        </button>

        {/* Sound toggle */}
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
          title={
            !soundEnabled
              ? "Enable sound effects"
              : audioUnlocked
              ? "SFX Active — Click to mute"
              : "Click to unlock typing & agent SFX"
          }
          className={`flex h-6 items-center gap-1 rounded-full px-1.5 font-mono text-[9px] tracking-wider transition-colors hover:bg-white/10 ${
            soundEnabled
              ? audioUnlocked
                ? "text-emerald-400"
                : "text-amber-300 animate-pulse"
              : "text-neutral-500"
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
          <span className="hidden md:inline">
            {!soundEnabled ? "MUTE" : audioUnlocked ? "SFX" : "ENABLE SFX"}
          </span>
        </button>

        {/* Toggle label */}
        <button
          type="button"
          onClick={toggleAgents}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Power className="h-3 w-3 text-neutral-400" />
          {agentsEnabled ? "AGENTS ON" : "AGENTS OFF"}
        </button>

        {/* STOP / RUN orange pill */}
        {agentsEnabled ? (
          <button
            type="button"
            onClick={stopAgents}
            className="inline-flex items-center gap-1 rounded-full bg-vermilion px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-white transition-colors hover:bg-vermilion-bright"
          >
            STOP
          </button>
        ) : (
          <button
            type="button"
            onClick={toggleAgents}
            className="inline-flex items-center gap-1 rounded-full bg-vermilion px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-white transition-colors hover:bg-vermilion-bright"
          >
            <Sparkles className="h-3 w-3" />
            RUN
          </button>
        )}
      </div>
    </div>
  );
}
