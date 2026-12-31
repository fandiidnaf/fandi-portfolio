export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  current: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface CredentialEntry {
  title: string;
  issuer: string;
  instructor: string;
  hours: string;
  completed: string;
  verificationUrl: string;
  verificationId: string;
}

export const experiences: ExperienceEntry[] = [
  {
    id: "siesta",
    period: "July 2026 — Present",
    role: "Mobile / Flutter Engineer",
    company: "PT Solusi Infotech Semesta Indonesia (SIESTA)",
    location: "Indonesia",
    current: true,
    summary:
      "Maintaining and scaling multi-brand white-label mobile platforms and leading core POS architecture migration across Android and iOS.",
    highlights: [
      "Architected and scaled PesantrenQu Mobile v2 (pesantrenqu-mobile-v2) at SIESTA, delivering a unified multi-brand white-label Flutter codebase serving guardians, administrators, teachers, and students across 60 partner Google Play Store and Apple App Store distributions.",
      "Automated white-label onboarding and mobile CI/CD delivery across Android and iOS using GitHub Actions, modular Fastlane lanes (build, signing, deploy, promote), Fastlane Match code signing, multi-brand store metadata, entitlements/App Store Connect automation, and custom Dart CLI tooling—eliminating manual reskinning and release errors across partner rollouts.",
      "Leading the ground-up architecture migration of PesantrenQu e-POS v2 (pesantrenqu-mpos-mobile-v2) from legacy React Native to a 3-layer Clean Architecture Flutter foundation (domain, data, presentation, DI) backed by Material Design 3 theming, multi-language localization, GetIt, and GoRouter.",
      "Engineered resilient POS transaction workflows combining local caching, connectivity-aware sync, and native platform hardware bindings (jnigen/ffigen) alongside modular static lint guardrails and structured observability logging.",
      "Standardized multi-environment delivery flavors (dev, staging, prod) with automated unit, widget, and integration test suites to verify feature parity during ongoing merchant POS migration.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Clean Architecture",
      "Material 3",
      "Fastlane",
      "Fastlane Match",
      "GitHub Actions CI/CD",
      "Kotlin",
      "Swift",
      "jnigen / ffigen",
    ],
  },
  {
    id: "freelance",
    period: "2025 — Present",
    role: "Flutter Developer",
    company: "Independent Contractor",
    location: "Remote",
    current: true,
    summary:
      "End-to-end delivery of consumer mobile apps, payment-enabled fintech platforms, and custom Flutter Web ERP systems for startups and SMEs.",
    highlights: [
      "Shipped ARM (Activation Resource Management) across Google Play Store and Apple App Store for the Flavor 3 enterprise event equipment rental suite (Synergic, Zpectra, Magnum), streamlining equipment planning, fulfillment monitoring, and post-event asset evaluation.",
      "Built and published Tetra Pulsa (Google Play Store & Apple App Store) using Clean Architecture, real-time WebSocket customer support chat, live transaction status updates, and Xendit payment gateway integration.",
      "Delivered EasyCool (Google Play Store) featuring offline-capable field technician persistence and reconnection sync for service dispatch, repair logging, and booking management.",
      "Engineered custom Flutter & Flutter Web ERP platforms (including CV. Lenna Usaha Sejati) with attendance tracking, multi-role access control (General Manager, Manager, Supervisor, Staff), and browser-accessible desktop operations.",
      "Owned end-to-end client delivery from technical architecture and REST API / Firebase / Supabase integration through Google Play Console and App Store Connect compliance and post-release maintenance.",
    ],
    stack: [
      "Flutter",
      "Flutter Web",
      "Clean Architecture",
      "REST API",
      "WebSockets",
      "Xendit",
      "Firebase",
      "Supabase",
    ],
  },
  {
    id: "bali-project",
    period: "July 2025 — January 2026",
    role: "Flutter Developer",
    company: "PT Bali Project Indonesia",
    location: "Ambarawa, Semarang, Indonesia",
    current: false,
    summary:
      "Built greenfield consumer mobile applications with BLoC state management and Clean Architecture prior to company restructuring.",
    highlights: [
      "Engineered OpenJob, a cross-platform job search mobile app built with Flutter, BLoC state management, Firebase Cloud Messaging (FCM), and Clean Architecture, delivering candidate discovery, application tracking, and alert workflows to near-release readiness prior to company restructuring.",
      "Architected the UI/UX component system and Clean Architecture foundation for Battery Bird, a portable power bank rental application, defining decoupled domain entities, repository interfaces, and reactive state boundaries.",
      "Partnered with UI/UX designers and backend engineers in Agile sprint cycles to standardize API contract validation, error-handling patterns, and maintainable feature conventions across greenfield projects.",
    ],
    stack: ["Flutter", "Dart", "BLoC", "Firebase FCM", "Clean Architecture"],
  },
  {
    id: "ordo",
    period: "July 2024 — November 2024",
    role: "Mobile Developer Intern",
    company: "PT Ordo Teknologi Karya",
    location: "Surabaya, Indonesia",
    current: false,
    summary:
      "Contributed production features to published consumer mobile applications and internal enterprise tools.",
    highlights: [
      "Contributed production Flutter features to Kolam Ulam (Google Play Store, 100+ downloads), shipping aquaculture calculators, real-time specialist consultations, sustainability guides, and marketplace flows using REST APIs and BLoC/GetX.",
      "Built role-based UI modules and real-time approval tracking views for Azarine App, an internal invoice management system backed by Firebase Auth, Cloud Firestore, Cloud Storage, and FCM push alerts.",
      "Collaborated on commercial client Flutter deliveries including Texkleen (GPS hotel laundry logistics via Laravel API), xymart & xymart Delivery (Xendit checkout and FCM courier sync), and Fun Club Tutoring (landscape tablet stylus math canvas).",
      "Implemented modular widget compositions and responsive layouts across smartphone and landscape tablet form factors within Agile production sprints.",
    ],
    stack: ["Flutter", "Dart", "BLoC", "GetX", "REST API", "Firebase"],
  },
];

export const education: EducationEntry = {
  degree: "High School Diploma, Computer Network and Telecommunications",
  institution: "SMKN 1 Kediri",
  location: "Kediri, East Java, Indonesia",
  period: "2022 — 2025",
};

export const credentials: CredentialEntry[] = [
  {
    title: "Deep Dive Android Development using Jetpack Compose",
    issuer: "Udemy",
    instructor: "Dr. Ron Erez",
    hours: "30 total hours",
    completed: "December 2026",
    verificationUrl:
      "https://ude.my/UC-3160de83-97c1-4b95-bb90-a24622b98786",
    verificationId: "UC-3160de83-97c1-4b95-bb90-a24622b98786",
  },
];
