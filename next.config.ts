import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // kuromojin reads its 4.6 MB dictionary from node_modules at runtime: keep it
  // out of the bundle, and ship the dictionary file with the translate route.
  serverExternalPackages: ["kuromojin"],
  outputFileTracingIncludes: {
    "/api/translate": ["./node_modules/kuromojin/dict/**"],
  },
};

export default nextConfig;
