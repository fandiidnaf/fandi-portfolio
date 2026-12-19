import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

const footerRoutes = [
  { href: "/work", label: "Shipped Work" },
  { href: "/oss", label: "Open Source" },
  { href: "/about", label: "About & Timeline" },
  { href: "/cv", label: "Web CV & PDF" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="no-print border-t border-hairline bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-ink transition-colors hover:text-accent"
            >
              <span className="relative h-6 w-6 shrink-0 overflow-hidden border border-hairline bg-ink">
                <Image
                  src="/icon-web.png"
                  alt="Moh. Dwi Afandi monogram"
                  fill
                  className="object-cover"
                  sizes="24px"
                />
              </span>
              <span>{profile.name}</span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              {profile.role} — shipping multi-brand Flutter platforms, native Android/iOS integrations, and open-source developer tooling from {profile.location}.
            </p>
            <p className="font-mono text-xs text-muted">
              <a
                href={`mailto:${profile.email}`}
                className="underline decoration-hairline underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {profile.email}
              </a>
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              {footerRoutes.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="text-muted transition-colors hover:text-accent"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Connect
            </h2>
            <ul className="space-y-2 text-sm">
              {profile.socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-data">
            © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-xs">{profile.timezone}</p>
        </div>
      </div>
    </footer>
  );
}
