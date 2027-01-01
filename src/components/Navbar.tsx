"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, FileDown } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { EASE_ARCHITECTURAL } from "@/components/MotionPrimitives";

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

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent sm:text-base"
        >
          <span className="relative h-7 w-7 shrink-0 overflow-hidden border border-hairline bg-ink transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/icon-web.png"
              alt="Moh. Dwi Afandi monogram"
              fill
              className="object-cover"
              sizes="28px"
              priority
            />
          </span>
          <span>Moh. Dwi Afandi</span>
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
                className={`relative px-3.5 py-2 text-sm transition-colors ${
                  active ? "font-medium text-accent" : "text-muted hover:text-ink"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ duration: 0.28, ease: EASE_ARCHITECTURAL }}
                    className="absolute right-3.5 bottom-0 left-3.5 h-0.5 bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <a
            href="/Moh_Dwi_Afandi_CV_ATS.pdf"
            download="Moh_Dwi_Afandi_CV_ATS.pdf"
            className="inline-flex h-9 items-center gap-2 border border-ink bg-ink px-3.5 text-xs font-medium text-canvas transition-all duration-150 hover:border-accent hover:bg-accent hover:text-white active:scale-[0.98]"
          >
            <FileDown className="h-3.5 w-3.5" strokeWidth={1.7} />
            <span>Resume</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center border border-hairline bg-surface text-ink transition-colors hover:border-ink cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.6} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              aria-hidden="true"
              onClick={() => setMobileOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-30 bg-ink/40 md:hidden"
            />
            <motion.div
              key="mobile-nav-panel"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
              className="fixed inset-x-0 top-16 z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-t border-hairline bg-canvas px-6 py-4 md:hidden"
            >
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const active =
                    pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`border-b border-hairline/60 py-3 text-sm ${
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
                  className="mt-3 inline-flex h-11 items-center justify-center gap-2 bg-ink px-4 text-sm font-medium text-canvas"
                >
                  <FileDown className="h-4 w-4" strokeWidth={1.7} />
                  <span>Download Resume (PDF)</span>
                </a>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
