export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface EngineeringPrinciple {
  title: string;
  detail: string;
}

export const SITE_URL = "https://fandiidnaf.dev";

export const profile = {
  name: "Moh. Dwi Afandi",
  handle: "fandiidnaf",
  role: "Mobile & Flutter Engineer",
  subtitle: "Multi-Brand Platforms, Mobile CI/CD & Developer Tooling",
  location: "Kediri, East Java, Indonesia",
  timezone: "UTC+7 (WIB) — Remote Ready",
  email: "fandigit7@gmail.com",
  availability: {
    status: "Open to opportunities",
    summary:
      "Available for full-time remote global roles, top Indonesian product teams, and select mobile architecture engagements.",
  },
  portrait: "/photo-profile.png",
  bio: [
    "I'm a Mobile & Flutter Engineer with 2+ years of hands-on experience designing, automating, and shipping cross-platform mobile applications, production mobile CI/CD pipelines (Fastlane, Fastlane Match, GitHub Actions), Flutter Web ERPs, and developer productivity tools.",
    "At PT Solusi Infotech Semesta Indonesia (SIESTA), I maintain a multi-brand white-label Flutter platform powering PesantrenQu and 60 partner app distributions across Google Play Store and Apple App Store—backed by modular Android/iOS Fastlane lanes (build, signing, deploy, promote), Match code signing, and automated store metadata workflows—while leading the Clean Architecture migration of PesantrenQu e-POS v2.",
    "Alongside product engineering, I build open-source developer tools—including published native Kotlin plugins for Android Studio and IntelliJ IDEA—and am actively expanding my native Android craft across Jetpack Compose and Kotlin Multiplatform (KMP).",
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/fandiidnaf",
      handle: "github.com/fandiidnaf",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/moh-dwi-afandi",
      handle: "linkedin.com/in/moh-dwi-afandi",
    },
    {
      label: "JetBrains Marketplace",
      href: "https://plugins.jetbrains.com/plugin/36755-arb-studio/",
      handle: "ARB Studio Plugin",
    },
  ] satisfies SocialLink[],
  principles: [
    {
      title: "Architecture That Scales With Teams",
      detail:
        "Clean layer boundaries, strict static guardrails, and predictable state management so multi-app codebases stay fast to change without regressions.",
    },
    {
      title: "Automated Release Discipline",
      detail:
        "Shipping to 60+ Play Store and App Store targets requires reproducible flavor configs, modular Fastlane lanes (build, signing, deploy, promote), Fastlane Match code signing, GitHub Actions CI/CD, and zero manual release guesswork.",
    },
    {
      title: "Tooling Where Friction Appears",
      detail:
        "When localization workflows, Gradle BOMs, or IDE documentation slow engineers down, I build native plugins and utilities to remove the bottleneck permanently.",
    },
    {
      title: "Cross-Platform With Native Depth",
      detail:
        "Blending Flutter delivery speed with native Kotlin, Jetpack Compose, Kotlin Multiplatform (KMP), Swift, and FFI/JNI platform bindings.",
    },
  ] satisfies EngineeringPrinciple[],
} as const;
