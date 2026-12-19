import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Moh. Dwi Afandi for Mobile / Flutter engineering roles, developer tooling collaborations, or architecture consulting.",
};

export default function ContactPage() {
  return (
    <div className="motion-enter">
      <section className="blueprint-grid border-b border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-18">
          <div className="max-w-2xl space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Let&apos;s talk{" "}
              <span className="font-serif font-normal italic text-accent">
                engineering
              </span>
              .
            </h1>
            <p className="text-base leading-relaxed text-muted">
              Open to remote global Mobile / Flutter Engineer roles, Indonesian
              product engineering teams, and developer tooling collaborations.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="border border-hairline bg-surface p-6 md:p-8 lg:col-span-7">
              <h2 className="mb-6 text-xl font-semibold text-ink">
                Send a message
              </h2>
              <ContactForm />
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="border border-hairline bg-surface p-6 space-y-5">
                <h2 className="text-xl font-semibold text-ink">
                  Direct Channels
                </h2>

                <div className="space-y-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-start gap-3 border border-hairline bg-canvas p-4 transition-colors hover:border-accent"
                  >
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={1.7}
                    />
                    <div>
                      <div className="text-xs text-muted">Email</div>
                      <div className="font-mono text-sm font-medium text-ink">
                        {profile.email}
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 border border-hairline bg-canvas p-4">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={1.7}
                    />
                    <div>
                      <div className="text-xs text-muted">Location</div>
                      <div className="text-sm font-medium text-ink">
                        {profile.location}
                      </div>
                      <div className="font-mono text-xs text-muted">
                        {profile.timezone}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 border-t border-hairline pt-4">
                  <div className="text-xs font-medium text-muted">
                    Verified Profiles
                  </div>
                  <div className="space-y-2">
                    {profile.socials.map((social) => (
                      <a
                        key={social.href}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        <span>{social.label}</span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-muted">
                          <span>{social.handle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border border-live/30 bg-live-bg p-6 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs font-medium text-live">
                  <span className="h-2 w-2 rounded-full bg-live" />
                  <span>{profile.availability.status}</span>
                </div>
                <p className="text-sm leading-relaxed text-ink">
                  {profile.availability.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
