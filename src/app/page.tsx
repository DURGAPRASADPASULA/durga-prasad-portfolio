import React from "react";
import { AgentProvider } from "@/components/AgentContext";
import { BootLoader } from "@/components/BootLoader";
import { Navbar } from "@/components/Navbar";
import { AgentCursorsLayer } from "@/components/AgentCursorsLayer";
import { HeroSection } from "@/components/HeroSection";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { StackMarqueeSection } from "@/components/StackMarqueeSection";
import { TrackRecordSection } from "@/components/TrackRecordSection";
import { ContactFooterSection } from "@/components/ContactFooterSection";
import { AgentDock } from "@/components/AgentDock";

export default function HomePage() {
  return (
    <AgentProvider>
      <div className="relative min-h-screen bg-obsidian bg-noise text-neutral-100">
        {/* Left-edge signature vermilion accent stripe */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 left-0 z-40 w-[2px] bg-gradient-to-b from-vermilion via-vermilion/60 to-vermilion/10"
        />

        <BootLoader />
        <Navbar />
        <AgentCursorsLayer />

        <main>
          <HeroSection />
          <SelectedWorkSection />
          <StackMarqueeSection />
          <TrackRecordSection />
          <ContactFooterSection />
        </main>

        <AgentDock />
      </div>
    </AgentProvider>
  );
}
