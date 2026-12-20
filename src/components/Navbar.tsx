"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  onOpenCommand: () => void;
}

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Lab", href: "/lab" },
  { label: "Stack", href: "/#stack" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group min-h-[44px] py-1">
          <span className="w-8 h-8 border border-border overflow-hidden bg-surface shrink-0">
            <img
              src="/images/favico.ico"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="text-sm font-medium tracking-tight text-ink">
            {PROFILE.shortName}
          </span>
        </Link>

        <nav className="hidden sm:flex items-center gap-7" aria-label="Primary">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.08em] uppercase text-ink-secondary hover:text-ink transition-colors py-2 px-1"
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="text-xs font-mono text-ink-muted hover:text-ink border border-border px-2.5 py-1.5 min-h-[36px] min-w-[44px] transition-colors cursor-pointer"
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
        <nav className="sm:hidden border-t border-border bg-bg px-5 py-3 flex flex-col gap-2" aria-label="Mobile">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-xs uppercase tracking-[0.08em] text-ink-secondary hover:text-ink py-2.5 min-h-[44px] flex items-center"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
