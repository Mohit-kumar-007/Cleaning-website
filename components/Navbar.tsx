"use client";

import { useState } from "react";
import { CloseIcon, MenuIcon } from "./icons";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#areas", label: "Areas we serve" },
  { href: "#partners", label: "Become a partner" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-gradient-to-br from-orange-500 to-orange-600 font-display text-sm font-bold text-ink-950">
            C
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            Chamkeela
          </span>
        </a>

        <nav className="hidden items-center gap-8 font-body text-sm font-medium text-ink-soft md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-ink-900">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#check"
            className="hidden rounded-full bg-ink-950 px-5 py-2.5 font-body text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink-950/25 sm:inline-flex"
          >
            Check availability
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper-card px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4 font-body text-sm font-medium text-ink-soft">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a
              href="#check"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-ink-950 px-5 py-2.5 text-center font-semibold text-white"
            >
              Check availability
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
