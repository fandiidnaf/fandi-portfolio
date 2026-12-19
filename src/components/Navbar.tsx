"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, FileDown } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { href: "/work", label: "Work" },
  { href: "/oss", label: "Open Source" },
  { href: "/about", label: "About" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-ink transition-colors hover:text-accent"
        >
          <span className="inline-block h-2.5 w-2.5 bg-accent" aria-hidden="true" />
          <span>fandiidnaf.dev</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 text-sm transition-colors ${
                  active
                    ? "font-medium text-accent underline decoration-accent decoration-2 underline-offset-8"
                    : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <a
            href="/Moh_Dwi_Afandi_CV_ATS.pdf"
            download="Moh_Dwi_Afandi_CV_ATS.pdf"
            className="inline-flex h-9 items-center gap-2 border border-ink bg-ink px-3.5 text-xs font-medium text-canvas transition-colors hover:border-accent hover:bg-accent hover:text-white"
          >
            <FileDown className="h-3.5 w-3.5" strokeWidth={1.7} />
            <span>ATS Resume</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-surface text-ink cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.6} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-hairline bg-canvas px-6 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`border-b border-hairline/60 py-2.5 text-sm ${
                    active ? "font-semibold text-accent" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href="/Moh_Dwi_Afandi_CV_ATS.pdf"
              download="Moh_Dwi_Afandi_CV_ATS.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex h-10 items-center justify-center gap-2 bg-ink px-4 text-sm font-medium text-canvas"
            >
              <FileDown className="h-4 w-4" strokeWidth={1.7} />
              <span>Download ATS Resume (PDF)</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
