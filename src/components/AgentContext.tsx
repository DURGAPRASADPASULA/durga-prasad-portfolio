"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  PORTFOLIO_DATA,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { soundEngine } from "@/lib/soundEngine";

interface GitHubRepoApiItem {
  name: string;
  description: string | null;
  language: string | null;
  homepage: string | null;
  html_url: string;
  default_branch?: string;
  topics?: string[];
  updated_at: string;
  private?: boolean;
}

const HIDDEN_REPOS = new Set([
  "PASULA-DURGA-PRASAD-",
  "durga-prasad-portfolio",
  "Trade-biginerr",
]);

function normalizeUrl(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

interface AgentContextValue {
  booting: boolean;
  bootCycle: number;
  agentsEnabled: boolean;
  agentsPaused: boolean;
  soundEnabled: boolean;
  audioUnlocked: boolean;
  toastMessage: string | null;
  projects: ProjectItem[];
  syncStatus: "static" | "syncing" | "synced";
  finishBoot: () => void;
  replayBoot: () => void;
  toggleAgents: () => void;
  togglePause: () => void;
  toggleSound: () => void;
  stopAgents: () => void;
  notify: (message: string) => void;
  syncGitHubProjects: (showToast?: boolean) => Promise<void>;
}

const AgentContext = createContext<AgentContextValue | null>(null);

export function AgentProvider({ children }: { children: React.ReactNode }) {
  const [booting, setBooting] = useState(true);
  const [bootCycle, setBootCycle] = useState(0);
  const [agentsEnabled, setAgentsEnabled] = useState(true);
  const [agentsPaused, setAgentsPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [projects, setProjects] = useState<ProjectItem[]>(
    PORTFOLIO_DATA.projects
  );
  const [syncStatus, setSyncStatus] = useState<"static" | "syncing" | "synced">(
    "static"
  );
  const toastTimerRef = useRef<number | null>(null);
  const bootTimerRef = useRef<number | null>(null);

  const scheduleBootEnd = () => {
    if (bootTimerRef.current) window.clearTimeout(bootTimerRef.current);
    bootTimerRef.current = window.setTimeout(() => {
      setBooting(false);
      if (soundEngine.isReady()) {
        soundEngine.playChime("boot");
      }
    }, 1450);
  };

  const notify = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const syncGitHubProjects = useCallback(
    async (showToast = false) => {
      setSyncStatus("syncing");
      try {
        const res = await fetch(
          `https://api.github.com/users/${PORTFOLIO_DATA.contact.githubHandle}/repos?per_page=100&sort=updated`,
          { cache: "no-store" }
        );
        if (!res.ok) throw new Error(`GitHub API HTTP ${res.status}`);
        const repos = (await res.json()) as GitHubRepoApiItem[];
        if (!Array.isArray(repos)) throw new Error("Unexpected GitHub response");

        const curatedByRepo = new Map(
          PORTFOLIO_DATA.projects.map((p) => [p.repoName.toLowerCase(), p])
        );

        const visibleRepos = repos.filter(
          (r) => !r.private && !HIDDEN_REPOS.has(r.name)
        );

        // Enrich any new repo missing a clear description via metadata.json if present
        const enrichedMeta = new Map<
          string,
          { name?: string; description?: string }
        >();
        await Promise.allSettled(
          visibleRepos.map(async (repo) => {
            const curated = curatedByRepo.get(repo.name.toLowerCase());
            const needsMeta =
              !curated && (!repo.description || repo.description.trim().length <= 3);
            if (!needsMeta) return;
            try {
              const branch = repo.default_branch || "main";
              const metaRes = await fetch(
                `https://raw.githubusercontent.com/${PORTFOLIO_DATA.contact.githubHandle}/${repo.name}/${branch}/metadata.json`
              );
              if (metaRes.ok) {
                const metaJson = (await metaRes.json()) as {
                  name?: string;
                  description?: string;
                };
                enrichedMeta.set(repo.name.toLowerCase(), metaJson);
              }
            } catch {
              // metadata.json is optional
            }
          })
        );

        const merged: ProjectItem[] = visibleRepos.map((repo, idx) => {
          const curated = curatedByRepo.get(repo.name.toLowerCase());
          const liveUrl = normalizeUrl(repo.homepage) ?? curated?.liveUrl;
          const year = repo.updated_at
            ? new Date(repo.updated_at).getFullYear().toString()
            : curated?.year || "2026";

          const baseStack = curated ? [...curated.stack] : [];
          if (repo.language && !baseStack.includes(repo.language)) {
            baseStack.unshift(repo.language);
          }
          if (repo.topics) {
            for (const topic of repo.topics) {
              if (!baseStack.includes(topic) && baseStack.length < 5) {
                baseStack.push(topic);
              }
            }
          }
          if (baseStack.length === 0) baseStack.push("GitHub");

          const isTypeScript =
            repo.language === "TypeScript" ||
            baseStack.some((t) => t.toLowerCase() === "typescript");

          const cats = new Set<ProjectCategory>(["all"]);
          if (liveUrl) cats.add("live");
          if (isTypeScript) cats.add("typescript");
          if (!liveUrl && !isTypeScript) cats.add("experiments");

          const extraMeta = enrichedMeta.get(repo.name.toLowerCase());
          const cleanDesc =
            repo.description && repo.description.trim().length > 3
              ? repo.description.trim()
              : undefined;

          if (curated) {
            return {
              ...curated,
              number: String(idx + 1).padStart(2, "0"),
              liveUrl,
              codeUrl: repo.html_url || curated.codeUrl,
              year,
              stack: baseStack.slice(0, 5),
              categories: Array.from(cats),
              meta: liveUrl
                ? curated.meta.includes("VERCEL LIVE")
                  ? curated.meta
                  : `${repo.language ? repo.language.toUpperCase() : "WEB"}  |  LIVE DEPLOY  |  ${year}`
                : curated.meta,
            };
          }

          const title = (extraMeta?.name || repo.name).toUpperCase();
          const summary =
            extraMeta?.description ||
            cleanDesc ||
            `Public GitHub repository ${repo.name} synced automatically from github.com/${PORTFOLIO_DATA.contact.githubHandle}.`;

          return {
            number: String(idx + 1).padStart(2, "0"),
            title,
            repoName: repo.name,
            meta: `${repo.language ? repo.language.toUpperCase() : "GITHUB REPO"}  |  ${liveUrl ? "LIVE DEPLOY" : "GITHUB"}  |  ${year}`,
            summary,
            bullets: [
              `Automatically synced from github.com/${PORTFOLIO_DATA.contact.githubHandle}/${repo.name}`,
              liveUrl
                ? `Live deployment active at ${liveUrl.replace(/^https?:\/\//, "")}`
                : `Primary stack: ${baseStack.join(", ")}`,
            ],
            stack: baseStack.slice(0, 5),
            categories: Array.from(cats),
            liveUrl,
            codeUrl: repo.html_url,
            year,
          };
        });

        if (merged.length > 0) {
          setProjects(merged);
        }
        setSyncStatus("synced");
        if (showToast) {
          notify(`Synced ${merged.length} repositories from GitHub`);
        }
      } catch {
        setSyncStatus("static");
        if (showToast) {
          notify("Showing cached GitHub projects");
        }
      }
    },
    [notify]
  );

  useEffect(() => {
    scheduleBootEnd();
    syncGitHubProjects(false);

    const handleFirstGesture = () => {
      soundEngine.unlock();
      setAudioUnlocked(true);
    };
    window.addEventListener("pointerdown", handleFirstGesture, { once: true });
    window.addEventListener("keydown", handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      if (bootTimerRef.current) window.clearTimeout(bootTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, [syncGitHubProjects]);

  const finishBoot = () => {
    soundEngine.unlock();
    setAudioUnlocked(true);
    soundEngine.playChime("boot");
    setBooting(false);
  };

  const replayBoot = () => {
    soundEngine.unlock();
    setAudioUnlocked(true);
    soundEngine.playChime("boot");
    setAgentsEnabled(true);
    setAgentsPaused(false);
    setBootCycle((prev) => prev + 1);
    setBooting(true);
    scheduleBootEnd();
  };

  const toggleSound = () => {
    soundEngine.unlock();
    const wasLocked = !audioUnlocked;
    setAudioUnlocked(true);

    if (wasLocked && soundEnabled) {
      soundEngine.setMuted(false);
      soundEngine.playChime("boot");
      setAgentsEnabled(true);
      setAgentsPaused(false);
      setBootCycle((prev) => prev + 1);
      setBooting(true);
      scheduleBootEnd();
      notify("Sound synced — replaying agents");
      return;
    }

    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setMuted(!next);
      if (next) {
        soundEngine.playChime("complete");
        notify("Sound effects enabled");
      } else {
        notify("Sound effects muted");
      }
      return next;
    });
  };

  const toggleAgents = () => {
    soundEngine.unlock();
    setAudioUnlocked(true);
    soundEngine.playUiClick();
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
    soundEngine.unlock();
    setAudioUnlocked(true);
    soundEngine.playUiClick();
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
    soundEngine.unlock();
    setAudioUnlocked(true);
    soundEngine.playUiClick();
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
        soundEnabled,
        audioUnlocked,
        toastMessage,
        projects,
        syncStatus,
        finishBoot,
        replayBoot,
        toggleAgents,
        togglePause,
        toggleSound,
        stopAgents,
        notify,
        syncGitHubProjects,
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
