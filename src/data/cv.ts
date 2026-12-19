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
  "Mobile & Flutter Engineer and developer tooling author with 2+ years of hands-on experience shipping cross-platform mobile apps, Flutter Web ERPs, and developer productivity tools to production. Proven track record scaling a multi-brand white-label Flutter platform to 60 partner app distributions across Google Play Store and Apple App Store, automating release pipelines with Fastlane, integrating native Android/iOS capabilities (Kotlin, Swift, Jetpack Compose, Kotlin Multiplatform), and publishing open-source IDE tooling on JetBrains Marketplace.";

export const cvDocuments: CvDocument[] = [
  {
    id: "ats-1page",
    title: "ATS Resume (1-Page Primary)",
    subtitle:
      "Single-column A4 resume tuned for global remote and top tech ATS parsers.",
    pages: "1 page · A4",
    atsScore: "91/100 (Grade A)",
    href: "/Moh_Dwi_Afandi_CV_ATS.pdf",
    filename: "Moh_Dwi_Afandi_CV_ATS.pdf",
  },
  {
    id: "ats-extended",
    title: "Extended CV (2-Page Full)",
    subtitle:
      "Complete work history, 4 open-source tooling suites, and Professional Development credentials.",
    pages: "2 pages · A4",
    atsScore: "91/100 (Grade A)",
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
