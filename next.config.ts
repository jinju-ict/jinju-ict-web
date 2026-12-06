import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/paljaja/s/**/opengraph-image": [
      "./src/app/paljaja/s/gaegu-share-cover.ttf",
      "./src/app/paljaja/s/GAEGU-OFL.txt",
    ],
  },
};

export default nextConfig;
