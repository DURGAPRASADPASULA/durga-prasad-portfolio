"use client";

import React, { useEffect, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "work", label: "Work", href: "#work" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-5 left-1/2 z-40 -translate-x-1/2">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#121212]/85 px-2.5 py-1.5 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
      >
        <a
          href="#home"
          onClick={() => setActiveId("home")}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-vermilion font-mono text-[11px] font-bold text-white tracking-tight transition-transform hover:scale-105"
          title={PORTFOLIO_DATA.fullName}
        >
          {PORTFOLIO_DATA.monogram}
        </a>

        <div className="flex items-center gap-0.5 sm:gap-1 pl-1 pr-1.5">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-neutral-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
