import React from "react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border px-5 sm:px-8 py-8">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-ink-muted">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <span>{PROFILE.location}</span>
      </div>
    </footer>
  );
}
