export type OssCategory =
  | "ide-plugin"
  | "web-tool"
  | "cli-extension"
  | "flutter-package";

export interface OssProject {
  slug: string;
  name: string;
  category: OssCategory;
  categoryLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
  image?: string;
  primaryUrl: string;
  primaryLabel: string;
  githubUrl: string;
  hostedOnDomain?: boolean;
}

export const ossProjects: OssProject[] = [
  {
    slug: "arb-studio-intellij",
    name: "ARB Studio for IntelliJ & Android Studio",
    category: "ide-plugin",
    categoryLabel: "JetBrains Marketplace Plugin",
    summary:
      "Native Kotlin plugin for Android Studio and IntelliJ IDEA providing a side-by-side multi-locale .arb translation table, ICU MessageFormat validation quick-fixes, and one-action Dart string extraction.",
    highlights: [
      "Visual Text | Split | Table editor with immediate auto-save, undo/redo, and CSV import/export.",
      "ICU MessageFormat checks for plural, select, selectordinal, and placeholder metadata.",
      "Direct Cmd+Click navigation between Dart localization calls and .arb entries.",
    ],
    stack: ["Kotlin", "IntelliJ Platform SDK", "ICU MessageFormat", "Flutter l10n"],
    image: "/oss/arb-studio-table.png",
    primaryUrl: "https://plugins.jetbrains.com/plugin/36755-arb-studio/",
    primaryLabel: "JetBrains Marketplace",
    githubUrl: "https://github.com/fandiidnaf/arb-studio-intellij",
  },
  {
    slug: "depforge-intellij",
    name: "DepForge IntelliJ",
    category: "ide-plugin",
    categoryLabel: "IDE Plugin (KMP / Android / JVM)",
    summary:
      "Multi-repository Gradle dependency, plugin, and BOM manager inside Android Studio and IntelliJ IDEA supporting Kotlin Multiplatform (KMP), Android, JVM, and libs.versions.toml.",
    highlights: [
      "Inspects and manages version catalogs (libs.versions.toml) across multi-module Gradle builds.",
      "Built for Kotlin Multiplatform, Android, and JVM repository workflows.",
    ],
    stack: ["Kotlin", "IntelliJ Platform SDK", "Gradle Kotlin DSL", "KMP", "Android"],
    primaryUrl: "https://github.com/fandiidnaf/depforge-intellij",
    primaryLabel: "View Repository",
    githubUrl: "https://github.com/fandiidnaf/depforge-intellij",
  },
  {
    slug: "fastlane-handbook",
    name: "Fastlane Handbook",
    category: "web-tool",
    categoryLabel: "Engineering Field Guide",
    summary:
      "Comprehensive, high-density documentation and API reference for automating Android and iOS build, signing, and store release pipelines with Fastlane—served directly under fandiidnaf.dev.",
    highlights: [
      "Covers Match code signing, multi-flavor lanes, Play Console & App Store Connect automation.",
      "Hosted under fandiidnaf.dev/oss/fastlane-handbook/ via domain rewrites.",
    ],
    stack: ["Fastlane", "Astro Starlight", "Ruby", "Mobile CI/CD"],
    primaryUrl: "https://fandiidnaf.dev/oss/fastlane-handbook/",
    primaryLabel: "Open Handbook",
    githubUrl: "https://github.com/fandiidnaf/fastlane-handbook",
    hostedOnDomain: true,
  },
  {
    slug: "appcast-generator",
    name: "Appcast Generator",
    category: "web-tool",
    categoryLabel: "Web Utility (Flutter Web)",
    summary:
      "Interactive web utility for generating Sparkle and flutter_upgrader compatible appcast.xml release feeds—served directly under fandiidnaf.dev.",
    highlights: [
      "Generates validated XML update feeds for desktop and mobile `flutter_upgrader` setups.",
      "Hosted under fandiidnaf.dev/oss/appcast-generator/ via domain rewrites.",
    ],
    stack: ["Flutter Web", "Dart", "Sparkle XML", "flutter_upgrader"],
    primaryUrl: "https://fandiidnaf.dev/oss/appcast-generator/",
    primaryLabel: "Launch Web App",
    githubUrl: "https://github.com/fandiidnaf/appcast-generator",
    hostedOnDomain: true,
  },
  {
    slug: "browser-floating-tab",
    name: "Browser Floating Tab",
    category: "cli-extension",
    categoryLabel: "Chrome MV3 Extension",
    summary:
      "Zero-build Manifest V3 browser extension to float any web tab into an Always-on-Top multi-tab Document Picture-in-Picture overlay or standalone popup window and merge tabs back in one click.",
    highlights: [
      "Supports Document Picture-in-Picture overlays with vertical tab rail and instant mode toggle.",
      "Zero external build step with automated Node test and CI verification.",
    ],
    stack: ["JavaScript", "Chrome Manifest V3", "Document PiP API", "GitHub Actions"],
    image: "/oss/browser-floating-tab-pip.png",
    primaryUrl: "https://github.com/fandiidnaf/browser-floating-tab",
    primaryLabel: "View Repository",
    githubUrl: "https://github.com/fandiidnaf/browser-floating-tab",
  },
  {
    slug: "dart-intellij-third-party",
    name: "Dart IntelliJ Plugin (Custom LSP Fork)",
    category: "ide-plugin",
    categoryLabel: "Upstream Fork",
    summary:
      "Maintained custom fork of flutter/dart-intellij-third-party resolving missing Quick Documentation popups on named arguments and field-formal parameters under Dart SDK LSP completion.",
    highlights: [
      "Fixes Quick Documentation visibility across both legacy and LSP completion pipelines.",
      "Tracked against upstream IntelliJ Platform 2025/2026 and Gradle 9.9.4-all.",
    ],
    stack: ["Java / Kotlin", "IntelliJ Platform", "Dart LSP", "Gradle"],
    primaryUrl: "https://github.com/fandiidnaf/dart-intellij-third-party",
    primaryLabel: "View Fork",
    githubUrl: "https://github.com/fandiidnaf/dart-intellij-third-party",
  },
  {
    slug: "netbridge",
    name: "NetBridge & Homebrew Tap",
    category: "cli-extension",
    categoryLabel: "macOS Network CLI",
    summary:
      "Lightweight user-space network sharing gateway for macOS written in Go, enabling instant Wi-Fi, Ethernet, and VPN connection sharing to phones and laptops via QR code and CLI.",
    highlights: [
      "Distributed via Homebrew (fandiidnaf/homebrew-tap).",
      "Simplifies device testing behind corporate or VPN network configurations.",
    ],
    stack: ["Go", "macOS Networking", "CLI", "Homebrew"],
    primaryUrl: "https://github.com/fandiidnaf/netbridge",
    primaryLabel: "View Repository",
    githubUrl: "https://github.com/fandiidnaf/netbridge",
  },
  {
    slug: "smart_sketch",
    name: "Smart Sketch",
    category: "flutter-package",
    categoryLabel: "Flutter AI App",
    summary:
      "Handwriting and drawing math-solving Flutter application powered by Google ML Kit Digital Ink recognition.",
    highlights: [
      "Real-time digital ink stroke capture and expression evaluation.",
      "Hosted app privacy & info page routed under fandiidnaf.dev/oss/smart_sketch/.",
    ],
    stack: ["Flutter", "Dart", "ML Kit Digital Ink"],
    primaryUrl: "https://fandiidnaf.dev/oss/smart_sketch/",
    primaryLabel: "Privacy Policy Page",
    githubUrl: "https://github.com/fandiidnaf/smart_sketch",
    hostedOnDomain: true,
  },
  {
    slug: "manual_suspense",
    name: "manual_suspense",
    category: "flutter-package",
    categoryLabel: "Flutter Widget Package",
    summary:
      "Declarative Flutter loading-state boundary widget inspired by React Suspense with fine-grained programmatic control.",
    highlights: [
      "Decouples async loading states from widget tree boilerplate.",
    ],
    stack: ["Flutter", "Dart", "Widget Architecture"],
    primaryUrl: "https://github.com/fandiidnaf/manual_suspense",
    primaryLabel: "View Package",
    githubUrl: "https://github.com/fandiidnaf/manual_suspense",
  },
  {
    slug: "expandable_search_bar_plus",
    name: "expandable_search_bar_plus",
    category: "flutter-package",
    categoryLabel: "Flutter UI Package",
    summary:
      "Customizable, animated expandable search bar widget for Flutter with controller support and refined theming options.",
    highlights: [
      "Adds programmatic controller support and animation ergonomics over the original widget.",
    ],
    stack: ["Flutter", "Dart", "Animations"],
    primaryUrl: "https://github.com/fandiidnaf/expandable_search_bar_plus",
    primaryLabel: "View Package",
    githubUrl: "https://github.com/fandiidnaf/expandable_search_bar_plus",
  },
];
