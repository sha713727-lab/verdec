import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/insights/choose-the-right-foundation",
        destination: "/insights",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
