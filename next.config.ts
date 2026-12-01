import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import withSerwistInit from "@serwist/next";
import type { NextConfig } from "next";

// Precached public files: app art and icons only. Content packs are left out on
// purpose (they download per level into IndexedDB), and so is the og-image.
// (Serwist skips its own public glob when this list is given, so we build it.)
const PRECACHE_DIRS = ["illustrations", "icons"];
const publicEntries = PRECACHE_DIRS.flatMap((dir) =>
  readdirSync(join("public", dir)).map((f) => ({
    url: `/${dir}/${f}`,
    revision: createHash("md5").update(readFileSync(join("public", dir, f))).digest("hex"),
  })),
);

// Offline support: builds src/app/sw.ts into public/sw.js (production only;
// a service worker in dev would serve stale code).
const withSerwist = withSerwistInit({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development",
  // A study session must not reload itself when the connection comes back.
  reloadOnOnline: false,
  additionalPrecacheEntries: [...publicEntries, { url: "/~offline", revision: process.env.VERCEL_GIT_COMMIT_SHA ?? String(Date.now()) }],
});

const nextConfig: NextConfig = {
  // kuromojin reads its 4.6 MB dictionary from node_modules at runtime: keep it
  // out of the bundle, and ship the dictionary file with the translate route.
  serverExternalPackages: ["kuromojin"],
  outputFileTracingIncludes: {
    "/api/translate": ["./node_modules/kuromojin/dict/**"],
  },
};

export default withSerwist(nextConfig);
