export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CvDocument {
  id: string;
  title: string;
  subtitle: string;
  pages: string;
  atsScore: string;
  href: string;
  filename: string;
}

export const cvSummary =
  "Mobile & Flutter Engineer and developer tooling author with 2+ years of hands-on production experience building cross-platform Android/iOS applications, Flutter Web ERPs, and native IDE/CLI developer tools. Proven track record scaling a multi-brand white-label Flutter platform across 60 partner Google Play Store and Apple App Store distributions, automating asset generation and Fastlane release pipelines, leading a Clean Architecture POS migration, and integrating native Kotlin, Swift, Jetpack Compose, and Kotlin Multiplatform (KMP) capabilities.";

export const cvDocuments: CvDocument[] = [
  {
    id: "ats-1page",
    title: "ATS Resume (1-Page Primary)",
    subtitle:
      "Dense single-column A4 resume with 11 Google XYZ achievement bullets across 4 roles, open-source tooling, and core stack — tuned for rapid ATS screening.",
    pages: "1 page · A4",
    atsScore: "91/100 (Grade A · 100% KW)",
    href: "/Moh_Dwi_Afandi_CV_ATS.pdf",
    filename: "Moh_Dwi_Afandi_CV_ATS.pdf",
  },
  {
    id: "ats-extended",
    title: "Extended CV (2-Page Full)",
    subtitle:
      "Full 17-bullet Google XYZ work history across 4 roles, 6 open-source engineering suites, and Professional Development credentials.",
    pages: "2 pages · A4",
    atsScore: "91/100 (Grade A · 100% KW)",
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
      "Fastlane",
      "Android Gradle (Kotlin DSL)",
      "iOS SPM",
      "IntelliJ Platform SDK",
      "jnigen / ffigen",
      "GitHub Actions CI/CD",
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
