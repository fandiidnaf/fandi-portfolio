import type { NextConfig } from "next";

const GITHUB_PAGES_ORIGIN = "https://fandiidnaf.github.io";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/fastlane-handbook",
        destination: `${GITHUB_PAGES_ORIGIN}/fastlane-handbook/`,
      },
      {
        source: "/fastlane-handbook/:path*",
        destination: `${GITHUB_PAGES_ORIGIN}/fastlane-handbook/:path*`,
      },
      {
        source: "/appcast-generator",
        destination: `${GITHUB_PAGES_ORIGIN}/appcast-generator/`,
      },
      {
        source: "/appcast-generator/:path*",
        destination: `${GITHUB_PAGES_ORIGIN}/appcast-generator/:path*`,
      },
      {
        source: "/smart_sketch",
        destination: `${GITHUB_PAGES_ORIGIN}/smart_sketch/`,
      },
      {
        source: "/smart_sketch/:path*",
        destination: `${GITHUB_PAGES_ORIGIN}/smart_sketch/:path*`,
      },
    ];
  },
};

export default nextConfig;
