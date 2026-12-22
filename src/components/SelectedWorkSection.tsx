"use client";

import React, { useState } from "react";
import { ArrowUpRight, Eye, Github, Globe, RefreshCw, X } from "lucide-react";
import {
  PORTFOLIO_DATA,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { RevealFrame } from "./RevealFrame";
import { AgentTypeText } from "./AgentTypeText";
import { useAgents } from "./AgentContext";
import { soundEngine } from "@/lib/soundEngine";

const FILTER_META: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "live", label: "LIVE APPS" },
  { id: "typescript", label: "TYPESCRIPT" },
  { id: "experiments", label: "EXPERIMENTS" },
];

export function SelectedWorkSection() {
  const { projects, syncStatus, syncGitHubProjects } = useAgents();
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const liveCount = projects.filter((p) => Boolean(p.liveUrl)).length;

  const filters = FILTER_META.map((f) => ({
    ...f,
    label: `${f.label} (${
      projects.filter((p) => p.categories.some((c) => c === f.id)).length
    })`,
  }));

  const workStats = [
    { value: `${String(projects.length).padStart(2, "0")}.`, label: "GitHub Projects" },
    { value: `${String(liveCount).padStart(2, "0")}.`, label: "Live on Vercel" },
    PORTFOLIO_DATA.workStats[2],
  ];

  const visibleProjects = projects.filter((p) =>
    p.categories.some((c) => c === filter)
  );

  return (
    <section
      id="work"
      className="relative border-b border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Split header matching the reel's Selected Work section in frosted glass */}
        <RevealFrame tag="WORK_HEADER" agentName="Layout">
          <div className="glass-panel grid grid-cols-1 gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-vermilion">
                SELECTED WORK
              </p>
              <h2 className="mt-2 font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.9] tracking-tight text-white uppercase">
                <AgentTypeText
                  text="WORK THAT"
                  agent="Typeset"
                  action="h2"
                  color="#10B981"
                  textDark
                  speedMs={32}
                />{" "}
                <span className="block sm:inline text-vermilion">
                  <AgentTypeText
                    text="SHIPS."
                    agent="Ship"
                    action="accent"
                    color="#F04A23"
                    textDark={false}
                    delayMs={320}
                    speedMs={40}
                  />
                </span>
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-neutral-300">
                <AgentTypeText
                  text={PORTFOLIO_DATA.workIntro}
                  agent="Copy"
                  action="typing..."
                  color="#14B8A6"
                  textDark
                  delayMs={260}
                  speedMs={14}
                  stepChars={3}
                />
              </p>

              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                {workStats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-3xl sm:text-4xl leading-none text-vermilion">
                      {stat.value}
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealFrame>

        {/* Working category filter bar + live GitHub sync indicator */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects"
          >
            {filters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    soundEngine.playUiClick();
                    setFilter(item.id);
                  }}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase transition-all ${
                    active
                      ? "bg-vermilion text-white shadow-[0_0_20px_rgba(240,74,35,0.45)]"
                      : "glass-card text-neutral-300 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => syncGitHubProjects(true)}
              className="glass-card inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-200 transition-all hover:border-emerald-400/50 hover:text-white"
              title="Refresh repositories from GitHub"
            >
              <RefreshCw
                className={`h-3 w-3 ${
                  syncStatus === "syncing"
                    ? "animate-spin text-vermilion"
                    : syncStatus === "synced"
                    ? "text-emerald-400"
                    : "text-neutral-400"
                }`}
              />
              <span>
                {syncStatus === "syncing"
                  ? "SYNCING GITHUB..."
                  : syncStatus === "synced"
                  ? "GITHUB AUTO-SYNCED"
                  : "SYNC GITHUB"}
              </span>
            </button>

            <a
              href={PORTFOLIO_DATA.contact.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400 hover:text-vermilion transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>ALL REPOS ON GITHUB</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Dynamic Project Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-x-12 lg:gap-y-12">
          {visibleProjects.map((project, index) => (
            <RevealFrame
              key={project.repoName}
              tag={`PROJECT_${project.number}`}
              agentName={index % 2 === 0 ? "Typeset" : "Grid"}
              delayMs={index * 70}
            >
              <article className="glass-card group flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:border-vermilion/50 hover:bg-white/[0.08]">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-4xl sm:text-5xl leading-none text-vermilion">
                      {project.number}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 text-right">
                      {project.meta}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl sm:text-4xl tracking-tight text-white uppercase">
                    <AgentTypeText
                      text={project.title}
                      agent={index % 2 === 0 ? "Copy" : "Typeset"}
                      action="typing..."
                      color={index % 2 === 0 ? "#14B8A6" : "#10B981"}
                      textDark
                      delayMs={120 + index * 90}
                      speedMs={28}
                    />
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
                    <AgentTypeText
                      text={project.summary}
                      agent={index % 2 === 0 ? "Scout" : "Motion"}
                      action="writing..."
                      color={index % 2 === 0 ? "#0EA5E9" : "#EC4899"}
                      textDark={index % 2 === 0}
                      delayMs={280 + index * 90}
                      speedMs={14}
                      stepChars={3}
                    />
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs sm:text-[13px] text-neutral-400">
                    {project.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1 w-2 shrink-0 bg-vermilion" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] text-neutral-200 backdrop-blur-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playUiClick();
                        setSelectedProject(project);
                      }}
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 transition-colors hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>INSPECT</span>
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-400 transition-colors hover:text-white"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        <span>LIVE</span>
                      </a>
                    )}

                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-vermilion transition-colors hover:text-white"
                    >
                      <span>CODE</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </RevealFrame>
          ))}
        </div>
      </div>

      {/* Interactive Project Inspector Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel w-full max-w-xl rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-vermilion">
                  REPO // {selectedProject.repoName}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-4xl text-white uppercase"
                >
                  {selectedProject.number}. {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-white/10 p-2 text-neutral-400 hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
              {selectedProject.summary}
            </p>

            <ul className="mt-5 space-y-2 border-y border-white/10 py-4 text-xs sm:text-sm text-neutral-300">
              {selectedProject.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-2 shrink-0 bg-vermilion" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-neutral-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-emerald-300 hover:bg-emerald-500/20"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>OPEN LIVE SITE</span>
                </a>
              )}
              <a
                href={selectedProject.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-vermilion px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-vermilion-bright"
              >
                <Github className="h-3.5 w-3.5" />
                <span>VIEW ON GITHUB</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
