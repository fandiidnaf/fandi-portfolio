export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CvDocument {
  id: string;
  title: string;
  subtitle: string;
  pages: string;
  badge: string;
  featured?: boolean;
  href: string;
  filename: string;
}

export const cvSummary =
  "Mobile & Flutter Engineer and developer tooling author with 2+ years of hands-on production experience building cross-platform Android/iOS applications, mobile CI/CD release automation (Fastlane, Fastlane Match, GitHub Actions), Flutter Web ERPs, and native IDE/CLI developer tools. Proven track record scaling a multi-brand white-label Flutter platform across 60 partner Google Play Store and Apple App Store distributions, automating multi-brand signing, metadata, and track promotion pipelines, leading a Clean Architecture POS migration, and integrating native Kotlin, Swift, Jetpack Compose, and Kotlin Multiplatform (KMP) capabilities.";

export const cvDocuments: CvDocument[] = [
  {
    id: "concise-1page",
    title: "Concise Resume",
    subtitle:
      "Focused single-column layout covering core production roles, multi-brand white-label scale, and primary mobile & tooling stack.",
    pages: "1 Page · A4 PDF",
    badge: "Quick Screening",
    href: "/Moh_Dwi_Afandi_CV_ATS.pdf",
    filename: "Moh_Dwi_Afandi_CV_ATS.pdf",
  },
  {
    id: "extended-2page",
    title: "Extended Technical CV",
    subtitle:
      "Complete role breakdown across commercial and enterprise deliveries, six open-source developer tools, and Jetpack Compose coursework.",
    pages: "2 Pages · A4 PDF",
    badge: "Full Detail",
    featured: true,
    href: "/Moh_Dwi_Afandi_CV_Extended.pdf",
    filename: "Moh_Dwi_Afandi_CV_Extended.pdf",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages & Frameworks",
    items: [
      "Dart",
      "Flutter",
      "Flutter Web",
      "Kotlin",
      "Jetpack Compose",
      "Kotlin Multiplatform (KMP)",
      "Swift",
      "TypeScript",
      "React",
      "Next.js",
      "Go",
      "Python",
    ],
  },
  {
    category: "Mobile Architecture & State",
    items: [
      "Clean Architecture",
      "BLoC / Cubit",
      "Riverpod",
      "Provider",
      "GetX",
      "Material Design 3",
      "Multi-Flavor & White-Label Systems",
      "Local Caching & Resilient Sync",
    ],
  },
  {
    category: "Native, Tooling & Automation",
    items: [
      "Fastlane (Match, Lanes, Promotion)",
      "GitHub Actions CI/CD",
      "Play Console & App Store Connect Automation",
      "Android Gradle (Kotlin DSL)",
      "iOS SPM",
      "IntelliJ Platform SDK",
      "jnigen / ffigen",
    ],
  },
  {
    category: "Backend, Cloud & APIs",
    items: [
      "REST API",
      "WebSockets",
      "Firebase (Auth, Firestore, Storage, FCM, Remote Config)",
      "Supabase",
      "Google Cloud Platform",
      "Xendit Payment Gateway",
    ],
  },
];
