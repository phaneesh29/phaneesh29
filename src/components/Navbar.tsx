"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  onOpenCommand: () => void;
}

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <span className="w-8 h-8 border border-border overflow-hidden bg-surface shrink-0">
            <img
              src="/images/anime-avatar.jpg"
              alt={PROFILE.name}
              className="w-full h-full object-cover object-top"
            />
          </span>
          <span className="text-sm font-medium tracking-tight text-ink">
            {PROFILE.shortName}
          </span>
        </a>

        <nav className="hidden sm:flex items-center gap-8" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs tracking-[0.06em] uppercase text-ink-secondary hover:text-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenCommand}
            className="text-xs font-mono text-ink-muted hover:text-ink border border-border px-2.5 py-1 transition-colors cursor-pointer"
          >
            ⌘K
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="sm:hidden p-2 border border-border text-ink"
        >
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {open && (
        <nav className="sm:hidden border-t border-border bg-bg px-5 py-3 flex flex-col gap-3">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-xs uppercase tracking-[0.08em] text-ink-secondary hover:text-ink py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
