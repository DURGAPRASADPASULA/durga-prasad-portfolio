"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";

interface AgentContextValue {
  booting: boolean;
  bootCycle: number;
  agentsEnabled: boolean;
  agentsPaused: boolean;
  toastMessage: string | null;
  finishBoot: () => void;
  replayBoot: () => void;
  toggleAgents: () => void;
  togglePause: () => void;
  stopAgents: () => void;
  notify: (message: string) => void;
}

const AgentContext = createContext<AgentContextValue | null>(null);

export function AgentProvider({ children }: { children: React.ReactNode }) {
  const [booting, setBooting] = useState(true);
  const [bootCycle, setBootCycle] = useState(0);
  const [agentsEnabled, setAgentsEnabled] = useState(true);
  const [agentsPaused, setAgentsPaused] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const bootTimerRef = useRef<number | null>(null);

  const scheduleBootEnd = () => {
    if (bootTimerRef.current) window.clearTimeout(bootTimerRef.current);
    bootTimerRef.current = window.setTimeout(() => {
      setBooting(false);
    }, 1450);
  };

  useEffect(() => {
    scheduleBootEnd();
    return () => {
      if (bootTimerRef.current) window.clearTimeout(bootTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const notify = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const finishBoot = () => setBooting(false);

  const replayBoot = () => {
    setAgentsEnabled(true);
    setAgentsPaused(false);
    setBootCycle((prev) => prev + 1);
    setBooting(true);
    scheduleBootEnd();
  };

  const toggleAgents = () => {
    setAgentsEnabled((prev) => {
      const next = !prev;
      if (next) {
        setAgentsPaused(false);
        setBootCycle((c) => c + 1);
        notify("12 live agents activated");
      } else {
        notify("Agents turned off");
      }
      return next;
    });
  };

  const togglePause = () => {
    if (!agentsEnabled) {
      setAgentsEnabled(true);
      setAgentsPaused(false);
      setBootCycle((c) => c + 1);
      notify("12 live agents resumed");
      return;
    }
    setAgentsPaused((prev) => {
      const next = !prev;
      notify(next ? "Agents paused" : "Agents resumed");
      return next;
    });
  };

  const stopAgents = () => {
    setAgentsEnabled(false);
    setAgentsPaused(false);
    notify("Agents stopped");
  };

  return (
    <AgentContext.Provider
      value={{
        booting,
        bootCycle,
        agentsEnabled,
        agentsPaused,
        toastMessage,
        finishBoot,
        replayBoot,
        toggleAgents,
        togglePause,
        stopAgents,
        notify,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-5 z-50 rounded-lg border border-vermilion/50 bg-[#121212]/95 px-4 py-2.5 font-mono text-xs text-white shadow-[0_10px_30px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-vermilion" />
          {toastMessage}
        </div>
      )}
    </AgentContext.Provider>
  );
}

export function useAgents() {
  const ctx = useContext(AgentContext);
  if (!ctx) {
    throw new Error("useAgents must be used inside AgentProvider");
  }
  return ctx;
}
