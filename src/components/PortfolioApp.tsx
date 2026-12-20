"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { AboutSection } from "./AboutSection";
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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:text-bg focus:px-4 focus:py-2 focus:text-xs focus:font-mono"
      >
        Skip to content
      </a>
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <main id="main-content">
        <Hero artView={artView} onArtViewChange={setArtView} />
        <AboutSection />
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
