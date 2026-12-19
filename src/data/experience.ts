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
      "Architected and maintained PesantrenQu Mobile v2 (pesantrenqu-mobile-v2), powering PesantrenQu and 60 partner app distributions across Google Play Store and Apple App Store.",
      "Automated multi-brand asset generation, runtime flavor configuration, deep-link routing, and store release pipelines using Fastlane and Dart CLI tooling.",
      "Leading the architecture migration of PesantrenQu e-POS v2 (pesantrenqu-mpos-mobile-v2) from React Native v1 to Flutter Clean Architecture and Material 3 with local caching, resilient sync, and native POS hardware bindings (jnigen/ffigen).",
      "Standardized modular codebase guardrails, structured observability logging, and automated unit, widget, and integration tests.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Clean Architecture",
      "Material 3",
      "Fastlane",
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
      "Shipped ARM (Activation Resource Management) across Google Play Store and Apple App Store as part of the Flavor 3 enterprise event rental suite.",
      "Built Tetra Pulsa (live on Google Play Store and Apple App Store) with real-time transaction processing, WebSocket live chat, and Xendit payment gateway integration.",
      "Delivered EasyCool (Google Play Store) with offline-capable service booking workflows, plus custom Flutter Web ERP systems (CV. Lenna Usaha Sejati) with multi-role access control.",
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
      "Developed OpenJob, a cross-platform job search mobile app using BLoC, Firebase Cloud Messaging (FCM), and Clean Architecture to near-release readiness (halted due to company restructuring).",
      "Built the complete UI/UX and Clean Architecture foundation for Battery Bird, a portable power bank rental application, collaborating closely with designers and backend engineers.",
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
      "Contributed to Kolam Ulam (Google Play Store, 100+ downloads), delivering aquaculture calculators, real-time expert consultations, sustainability guides, and marketplace flows using Flutter, REST API, and BLoC/GetX.",
      "Built role-based UI modules and tracking views for Azarine App, an internal invoice management system backed by Firebase Auth, Firestore, Cloud Storage, and FCM.",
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
