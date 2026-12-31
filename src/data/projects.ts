export type ProjectStatus = "published" | "in-development" | "enterprise";

export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  status: ProjectStatus;
  statusLabel: string;
  role: string;
  organization: string;
  period: string;
  featured: boolean;
  image: string;
  imageKind: "screenshot" | "app-icon";
  summary: string;
  problem: string;
  architecture: string[];
  outcomes: string[];
  stack: string[];
  links: {
    playStore?: string;
    appStore?: string;
    website?: string;
  };
  showsPartnerMatrix?: boolean;
}

export const projects: ProjectItem[] = [
  {
    slug: "pesantrenqu-v2",
    title: "PesantrenQu Mobile v2",
    tagline:
      "Multi-brand white-label Flutter platform powering 60 partner store distributions.",
    status: "published",
    statusLabel: "Production",
    role: "Mobile / Flutter Engineer",
    organization: "PT Solusi Infotech Semesta Indonesia (SIESTA)",
    period: "July 2026 — Present",
    featured: true,
    image: "/projects/pqu-icon.png",
    imageKind: "app-icon",
    summary:
      "Cross-platform digital boarding-school ecosystem serving guardians, administrators, teachers, and students across PesantrenQu and 60 white-label partner distributions on Google Play Store and Apple App Store.",
    problem:
      "Managing dozens of institutional app variants manually does not scale—theme drift, bundle identifier collisions, deep-link mismatches, and manual store uploads quickly bottleneck engineering velocity.",
    architecture: [
      "Unified multi-brand runtime configuration and per-flavor bundle/applicationId mapping from a single Flutter codebase.",
      "Automated brand asset generation (launcher icons, splash screens, identity resources) via custom Dart CLI scripts.",
      "Dynamic deep-link routing supporting shared flagship paths and partner-specific institutional namespaces.",
      "Automated Android and iOS CI/CD release orchestration using GitHub Actions, modular Fastlane lanes (build, signing, deploy, promote), Fastlane Match code signing, multi-brand store metadata, and App Store Connect entitlements automation.",
    ],
    outcomes: [
      "Maintains 60 active white-label partner distributions alongside the flagship PesantrenQu app.",
      "Eliminates manual brand reskinning errors through automated asset and flavor verification.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Multi-Flavor",
      "Fastlane",
      "Fastlane Match",
      "GitHub Actions CI/CD",
      "Firebase",
      "Deep Linking",
      "Android & iOS",
    ],
    links: {
      playStore:
        "https://play.google.com/store/apps/details?id=id.siesta.app.pesantrenqu",
      appStore: "https://apps.apple.com/id/app/pesantrenqu/id1606900728",
    },
    showsPartnerMatrix: true,
  },
  {
    slug: "pesantrenqu-mpos-v2",
    title: "PesantrenQu e-POS v2",
    tagline:
      "Clean Architecture Flutter migration of SIESTA's merchant Point-of-Sale mobile platform.",
    status: "in-development",
    statusLabel: "In Development",
    role: "Mobile / Flutter Engineer",
    organization: "PT Solusi Infotech Semesta Indonesia (SIESTA)",
    period: "December 2026 — Present",
    featured: true,
    image: "/projects/mpos-icon.png",
    imageKind: "app-icon",
    summary:
      "Active ground-up rewrite migrating the legacy React Native e-POS application onto a maintainable Flutter Clean Architecture and Material Design 3 foundation for Android and iOS.",
    problem:
      "Legacy cross-platform POS code accumulates tight coupling between UI screens, network state, and device peripherals, making feature parity and long-term maintenance costly.",
    architecture: [
      "Lean 3-layer Clean Architecture vertical slices (domain, data, presentation, DI) backed by GetIt and GoRouter.",
      "Material Design 3 native token system with built-in multi-language localization (gen-l10n).",
      "Local caching and resilient sync foundations designed to keep cashier workflows responsive under unstable connectivity.",
      "Native platform bindings (jnigen/ffigen) and automated static lint guardrails for architecture compliance.",
    ],
    outcomes: [
      "Establishes strict modular testability, structured observability logging, and multi-environment flavors (dev, staging, prod).",
      "Actively migrating core merchant workflows toward v2 release readiness (v1 live on Google Play Store).",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Clean Architecture",
      "Material 3",
      "jnigen / ffigen",
      "GetIt",
      "GoRouter",
    ],
    links: {
      playStore:
        "https://play.google.com/store/apps/details?id=id.siesta.app.pesantrenqu.pos",
    },
  },
  {
    slug: "tetra-pulsa",
    title: "Tetra Pulsa",
    tagline:
      "Fintech mobile application converting mobile credit into instant digital wallet balances.",
    status: "published",
    statusLabel: "Production",
    role: "Flutter Developer",
    organization: "Independent Contractor",
    period: "2025",
    featured: true,
    image: "/projects/tetra-pulsa.png",
    imageKind: "screenshot",
    summary:
      "Production fintech app live on both Google Play Store and Apple App Store enabling fast, verified conversion of mobile credit into cash and e-wallet balances (Dana, OVO, GoPay, ShopeePay).",
    problem:
      "Conversion workflows require real-time rate transparency, dependable live customer support, and resilient payment state updates across mobile networks.",
    architecture: [
      "Cross-platform Flutter client targeting Android and iOS with Clean Architecture separation.",
      "WebSocket-backed live chat support and real-time transaction status updates.",
      "Xendit payment gateway integration with complete transaction audit history.",
    ],
    outcomes: [
      "Shipped and live on both Google Play Store and Apple App Store.",
    ],
    stack: ["Flutter", "Dart", "WebSockets", "Xendit", "REST API"],
    links: {
      playStore:
        "https://play.google.com/store/apps/details?id=com.tetra.pulsa",
      appStore: "https://apps.apple.com/id/app/tetra-pulsa/id6458982998",
      website: "https://tetrapulsa.com",
    },
  },
  {
    slug: "arm",
    title: "ARM (Activation Resource Management)",
    tagline:
      "Enterprise equipment rental and asset management system for event organizers.",
    status: "published",
    statusLabel: "Production",
    role: "Flutter Developer",
    organization: "Independent Contractor",
    period: "2025",
    featured: true,
    image: "/projects/arm.png",
    imageKind: "screenshot",
    summary:
      "Part of the Flavor 3 enterprise suite (Synergic, Zpectra, Magnum), providing end-to-end equipment planning, fulfillment monitoring, and post-event asset evaluation.",
    problem:
      "Event production teams need synchronized visibility into equipment allocation, dispatch status, and field returns across multiple active venues.",
    architecture: [
      "Clean Architecture Flutter application shared across enterprise operational flavors.",
      "Real-time asset status tracking, planning tools, and structured post-event checklists.",
    ],
    outcomes: [
      "Published across both Google Play Store and Apple App Store.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Clean Architecture",
      "Enterprise Suite",
      "REST API",
    ],
    links: {
      playStore:
        "https://play.google.com/store/apps/developer?id=ARM+-+Activation+Resources+Management",
      appStore:
        "https://apps.apple.com/us/developer/pt-mega-wira-mandiri/id1497270724",
    },
  },
  {
    slug: "smart-sketch",
    title: "Smart Sketch",
    tagline:
      "Multi-page drafting notebook & offline handwriting math solver powered by ML Kit Digital Ink and a pure-Dart CAS engine.",
    status: "published",
    statusLabel: "Production",
    role: "Creator & Solo Mobile Engineer",
    organization: "Independent Release (fandiwork)",
    period: "2026",
    featured: false,
    image: "/projects/smart-sketch.png",
    imageKind: "screenshot",
    summary:
      "An offline-first drafting studio and handwriting math calculator built with Flutter 3.50.1 Clean Architecture, Drift (SQLite v2), Google ML Kit Digital Ink recognition, and a pure-Dart symbolic/numerical solver.",
    problem:
      "Handwriting OCR frequently misreads math symbols (such as x vs ×, 1 vs l, or ^ vs 7) and single-line calculators struggle with multi-page freehand notes, fractions, algebraic equations, and adaptive layouts across phones and tablets.",
    architecture: [
      "Structured strict 3-layer Clean Architecture across canvas, recognition, storage, notifications, and ads features with GetIt dependency injection, GoRouter, and fpdart Either error boundaries.",
      "Built a multi-candidate OCR repair pipeline combining Google ML Kit Digital Ink Recognition with a pure-Dart CAS solver supporting exact fractions, implicit multiplication, trigonometry, factorials, logarithms, and linear/quadratic equation steps.",
      "Migrated local persistence to Drift SQLite v2 storing multi-page canvases, graph/dot/blank rulings, and auto-scaled thumbnails, paired with PNG gallery export and local reminders.",
      "Wrapped Unity Ads monetization behind a provider-agnostic AdProvider contract and upgraded Android to Gradle 9.9.4 / AGP 9.5.3 built-in Kotlin alongside adaptive Drafting Studio Material 3 UI.",
    ],
    outcomes: [
      "Shipped v2.0.0 release package targeting Google Play Store (dev.fandiwork.smart_sketch) with bilingual English and Indonesian localization.",
      "Verified adaptive layouts across compact portrait, landscape, and tablet window classes alongside clean static analysis and automated unit/widget test coverage.",
    ],
    stack: [
      "Flutter 3.50.1",
      "Clean Architecture",
      "BLoC",
      "Drift SQLite",
      "Google ML Kit Digital Ink",
      "Pure-Dart CAS",
      "Unity Ads",
    ],
    links: {
      playStore:
        "https://play.google.com/store/apps/details?id=dev.fandiwork.smart_sketch",
      website: "https://fandiidnaf.dev/oss/smart_sketch/",
    },
  },
  {
    slug: "kolam-ulam",
    title: "Kolam Ulam",
    tagline:
      "Aquaculture management platform and marketplace for Indonesian freshwater fish farmers.",
    status: "published",
    statusLabel: "Production",
    role: "Mobile Developer Intern",
    organization: "PT Ordo Teknologi Karya",
    period: "July 2024 — November 2024",
    featured: false,
    image: "/projects/kolam-ulam.png",
    imageKind: "screenshot",
    summary:
      "Published Google Play Store application equipping fish farmers with cultivation calculators, real-time expert consultations, sustainability guides, and an integrated marketplace.",
    problem:
      "Smallholder aquaculture operators lacked accessible mobile calculators for feed/stock planning and direct access to domain specialists.",
    architecture: [
      "Modular Flutter features built with BLoC and GetX state management.",
      "REST API integration for marketplace orders, expert consultation channels, and Firebase notifications.",
    ],
    outcomes: [
      "Shipped to Google Play Store with 100+ downloads supporting regional farmers.",
    ],
    stack: ["Flutter", "Dart", "BLoC", "GetX", "REST API", "Firebase"],
    links: {
      playStore:
        "https://play.google.com/store/apps/details?id=com.kolam.ulam.app",
    },
  },
  {
    slug: "easycool",
    title: "EasyCool",
    tagline:
      "AC service booking and technician reporting app with offline-capable workflows.",
    status: "published",
    statusLabel: "Production",
    role: "Flutter Developer",
    organization: "Independent Contractor",
    period: "2025",
    featured: false,
    image: "/projects/easycool.png",
    imageKind: "screenshot",
    summary:
      "Field-service booking and reporting app on Google Play Store allowing customers to schedule technicians and track maintenance tasks (cleaning, repair, installation, Freon refill).",
    problem:
      "Technicians operating inside basements or utility rooms frequently lose mobile connectivity while logging maintenance reports.",
    architecture: [
      "Offline-capable reporting and job state persistence synchronized upon reconnection.",
      "Dedicated workflows for technician dispatch tracking and service category logging.",
    ],
    outcomes: ["Published on Google Play Store for technicians and customers."],
    stack: ["Flutter", "Dart", "Offline Persistence", "Service Booking"],
    links: {
      playStore:
        "https://play.google.com/store/apps/details?id=com.easycool.id",
    },
  },
  {
    slug: "fun-club-tutoring",
    title: "Fun Club Tutoring",
    tagline:
      "Tablet-optimized interactive mathematics e-learning suite for students and tutors.",
    status: "enterprise",
    statusLabel: "Enterprise Private",
    role: "Flutter Developer",
    organization: "PT Ordo Teknologi Karya / Client Delivery",
    period: "2024 — 2025",
    featured: false,
    image: "/projects/fct.png",
    imageKind: "screenshot",
    summary:
      "Dual-app e-learning experience (student and teacher editions) engineered for landscape tablets with stylus-based free drawing, real-time synchronization, and offline support.",
    problem:
      "Remote math tutoring requires low-latency shared canvas interaction tailored to tablet ergonomics and stylus input.",
    architecture: [
      "Custom stylus free-drawing canvas optimized for landscape tablet layouts.",
      "Real-time session state syncing paired with offline exercise availability.",
    ],
    outcomes: [
      "Delivered dual student/teacher tablet applications for private educational deployment.",
    ],
    stack: ["Flutter", "Tablet UI", "Stylus Canvas", "Real-Time Sync"],
    links: {},
  },
  {
    slug: "texkleen",
    title: "Texkleen",
    tagline:
      "Hospitality laundry operations platform with GPS tracking and approval workflows.",
    status: "enterprise",
    statusLabel: "Enterprise Private",
    role: "Flutter Developer",
    organization: "PT Ordo Teknologi Karya / Client Delivery",
    period: "2024 — 2025",
    featured: false,
    image: "/projects/texkleen.png",
    imageKind: "screenshot",
    summary:
      "Commercial hotel laundry tracking application combining real-time GPS pickup/delivery visibility, automated reporting, analytical summaries, and task approvals.",
    problem:
      "High-volume hotel linen logistics require verifiable chain-of-custody tracking from collection through processing and return.",
    architecture: [
      "Flutter mobile client integrated with a Laravel backend.",
      "Location telemetry, approval workflows, and automated operational reports.",
    ],
    outcomes: [
      "Deployed privately for commercial hospitality laundry operations.",
    ],
    stack: ["Flutter", "GPS Tracking", "Laravel API", "Workflow Approvals"],
    links: {
      website: "https://texkleenindo.com/",
    },
  },
  {
    slug: "xymart",
    title: "xymart & xymart Delivery",
    tagline:
      "Consumer grocery commerce app and companion driver delivery application.",
    status: "enterprise",
    statusLabel: "Enterprise Private",
    role: "Flutter Developer",
    organization: "PT Ordo Teknologi Karya / Client Delivery",
    period: "2024 — 2025",
    featured: false,
    image: "/projects/xymart.png",
    imageKind: "screenshot",
    summary:
      "Two-app retail ecosystem consisting of the customer grocery storefront (Xendit checkout, FCM alerts) and a companion driver dispatch app with live order status tracking.",
    problem:
      "Same-day grocery fulfillment requires synchronized order state transitions between shoppers, store fulfillment, and couriers.",
    architecture: [
      "Shared domain conventions across customer storefront and driver companion apps.",
      "Xendit payment gateway integration and Firebase Cloud Messaging push updates.",
    ],
    outcomes: [
      "Delivered integrated customer and driver applications for retail operations.",
    ],
    stack: ["Flutter", "Xendit", "Firebase FCM", "E-Commerce"],
    links: {
      website: "https://www.xymart.id/",
    },
  },
  {
    slug: "erp-systems",
    title: "Custom Flutter & Flutter Web ERPs",
    tagline:
      "Multi-role Enterprise Resource Planning platforms for attendance and operational workflows.",
    status: "enterprise",
    statusLabel: "Enterprise Private",
    role: "Flutter Developer",
    organization: "CV. Lenna Usaha Sejati & ERP ORDO",
    period: "2024 — 2025",
    featured: false,
    image: "/projects/erp-lus.png",
    imageKind: "screenshot",
    summary:
      "Full-scale ERP systems built in Flutter and Flutter Web featuring attendance tracking, multi-role access control, and browser-accessible operational dashboards.",
    problem:
      "SMEs needed unified internal ERP workflows accessible across both desktop browsers and mobile field teams without maintaining two separate codebases.",
    architecture: [
      "Clean Architecture with strict role-based access control across General Manager, Manager, Supervisor, and Staff scopes.",
      "Flutter Web browser compilation for desktop operations alongside mobile ERP modules.",
    ],
    outcomes: [
      "Delivered custom browser-based ERP operations for CV. Lenna Usaha Sejati and internal ERP modules.",
    ],
    stack: ["Flutter Web", "Flutter", "Clean Architecture", "RBAC", "REST API"],
    links: {},
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
