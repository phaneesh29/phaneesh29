"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { ProjectsSection } from "./ProjectsSection";
import { GitHubHeatmap } from "./GitHubHeatmap";
import { ArsenalAndTimeline } from "./ArsenalAndTimeline";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { CommandPalette } from "./CommandPalette";
import { ArtView } from "./PortraitMorphStage";

export function PortfolioApp() {
  const [artView, setArtView] = useState<ArtView>("scene");
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <main>
        <Hero artView={artView} onArtViewChange={setArtView} />
        <ProjectsSection />
        <GitHubHeatmap />
        <ArsenalAndTimeline />
        <ContactSection />
      </main>
      <Footer />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSetArtView={setArtView}
      />
    </div>
  );
}
