import type { NextConfig } from "next";

const GITHUB_PAGES_ORIGIN = "https://fandiidnaf.github.io";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/opensource",
        destination: "/oss",
        permanent: true,
      },
      {
        source: "/opensource/:path*",
        destination: "/oss/:path*",
        permanent: true,
      },
      {
        source: "/fastlane-handbook",
        destination: "/oss/fastlane-handbook/",
        permanent: true,
      },
      {
        source: "/fastlane-handbook/:path*",
        destination: "/oss/fastlane-handbook/:path*",
        permanent: true,
      },
      {
        source: "/appcast-generator",
        destination: "/oss/appcast-generator/",
        permanent: true,
      },
      {
        source: "/appcast-generator/:path*",
        destination: "/oss/appcast-generator/:path*",
        permanent: true,
      },
      {
        source: "/smart_sketch",
        destination: "/oss/smart_sketch/",
        permanent: true,
      },
      {
        source: "/smart_sketch/:path*",
        destination: "/oss/smart_sketch/:path*",
        permanent: true,
      },
      {
        source: "/flutter-blueprint",
        destination: "/oss/flutter-blueprint/",
        permanent: true,
      },
      {
        source: "/flutter-blueprint/:path*",
        destination: "/oss/flutter-blueprint/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/oss/fastlane-handbook",
        destination: `${GITHUB_PAGES_ORIGIN}/fastlane-handbook/`,
      },
      // GitHub Pages 301-redirects directory URLs lacking a trailing slash back to
      // fandiidnaf.github.io/.../, which loops with the upstream host redirect.
      // Append "/" for extensionless paths; let static assets fall through to :path*.
      {
        source: "/oss/fastlane-handbook/:path((?!.*\\.[^/]+$).*[^/])",
        destination: `${GITHUB_PAGES_ORIGIN}/fastlane-handbook/:path/`,
      },
      {
        source: "/oss/fastlane-handbook/:path*",
        destination: `${GITHUB_PAGES_ORIGIN}/fastlane-handbook/:path*`,
      },
      {
        source: "/oss/appcast-generator",
        destination: `${GITHUB_PAGES_ORIGIN}/appcast-generator/`,
      },
      {
        source: "/oss/appcast-generator/:path((?!.*\\.[^/]+$).*[^/])",
        destination: `${GITHUB_PAGES_ORIGIN}/appcast-generator/:path/`,
      },
      {
        source: "/oss/appcast-generator/:path*",
        destination: `${GITHUB_PAGES_ORIGIN}/appcast-generator/:path*`,
      },
      {
        source: "/oss/flutter-blueprint",
        destination: `${GITHUB_PAGES_ORIGIN}/flutter-blueprint/`,
      },
      {
        source: "/oss/flutter-blueprint/:path((?!.*\\.[^/]+$).*[^/])",
        destination: `${GITHUB_PAGES_ORIGIN}/flutter-blueprint/:path/`,
      },
      {
        source: "/oss/flutter-blueprint/:path*",
        destination: `${GITHUB_PAGES_ORIGIN}/flutter-blueprint/:path*`,
      },
    ];
  },
};

export default nextConfig;
