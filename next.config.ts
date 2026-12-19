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
    ];
  },
  async rewrites() {
    return [
      {
        source: "/oss/fastlane-handbook",
        destination: `${GITHUB_PAGES_ORIGIN}/fastlane-handbook/`,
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
        source: "/oss/appcast-generator/:path*",
        destination: `${GITHUB_PAGES_ORIGIN}/appcast-generator/:path*`,
      },
      {
        source: "/oss/smart_sketch",
        destination: `${GITHUB_PAGES_ORIGIN}/smart_sketch/`,
      },
      {
        source: "/oss/smart_sketch/:path*",
        destination: `${GITHUB_PAGES_ORIGIN}/smart_sketch/:path*`,
      },
    ];
  },
};

export default nextConfig;
