import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        // Où vivent les images uploadées dans le Studio Sanity.
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.lejournalastresnoirsactu.cm" }],
        destination: "https://lejournalastresnoirsactu.cm/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
