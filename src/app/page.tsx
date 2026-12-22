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
      <div className="relative min-h-screen bg-[#06070B] bg-noise text-neutral-100 overflow-x-hidden">
        {/* Ambient luminous mesh orbs behind frosted glass surfaces */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="animate-orb absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-vermilion/20 blur-[130px]" />
          <div
            className="animate-orb absolute top-[28%] -right-32 h-[520px] w-[520px] rounded-full bg-indigo-500/15 blur-[140px]"
            style={{ animationDelay: "4s" }}
          />
          <div
            className="animate-orb absolute bottom-[10%] left-[18%] h-[420px] w-[420px] rounded-full bg-teal-400/10 blur-[135px]"
            style={{ animationDelay: "8s" }}
          />
          <div className="absolute -bottom-32 right-[15%] h-[380px] w-[380px] rounded-full bg-vermilion/15 blur-[130px]" />
        </div>

        {/* Left-edge signature vermilion accent stripe */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 left-0 z-40 w-[2px] bg-gradient-to-b from-vermilion via-vermilion/60 to-vermilion/10"
        />

        <BootLoader />
        <Navbar />
        <AgentCursorsLayer />

        <main className="relative z-10">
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
