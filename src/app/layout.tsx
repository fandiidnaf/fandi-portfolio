import type { Metadata } from "next";
import { Geist, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionPrimitives";
import { profile, SITE_URL } from "@/data/profile";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description:
    "Portfolio of Moh. Dwi Afandi — Mobile & Flutter Engineer building multi-brand white-label apps, native Android/iOS integrations, and open-source developer tooling.",
  keywords: [
    "Moh Dwi Afandi",
    "fandiidnaf",
    "Mobile Engineer",
    "Flutter Engineer",
    "Kotlin",
    "Jetpack Compose",
    "Kotlin Multiplatform",
    "Swift",
    "IntelliJ Plugin",
    "Fastlane",
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  icons: {
    icon: "/icon-web.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "fandiidnaf.dev",
    title: `${profile.name} — ${profile.role}`,
    description:
      "Multi-brand Flutter platforms, Clean Architecture case studies, JetBrains Marketplace plugins, and ATS resume.",
    images: [
      {
        url: "/photo-profile.png",
        width: 800,
        height: 1000,
        alt: profile.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description:
      "Mobile & Flutter Engineer building multi-brand apps and developer tooling.",
    images: ["/photo-profile.png"],
  },
};

const themeScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.handle,
  url: SITE_URL,
  image: `${SITE_URL}${profile.portrait}`,
  email: profile.email,
  jobTitle: profile.role,
  sameAs: profile.socials.map((s) => s.href),
  knowsAbout: [
    "Flutter",
    "Dart",
    "Kotlin",
    "Jetpack Compose",
    "Kotlin Multiplatform",
    "Swift",
    "Clean Architecture",
    "Fastlane",
    "IntelliJ Platform SDK",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        {process.env.VERCEL === "1" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
