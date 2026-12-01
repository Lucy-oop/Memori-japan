/// <reference lib="webworker" />
// Memori's service worker (built by @serwist/next into public/sw.js).
//  - Precaches the app shell: Next's static JS/CSS, illustrations, icons, the offline page.
//  - Pages and their RSC payloads: network first, last copy offline (Serwist defaults).
//  - Supabase and the translate API are never cached: progress goes through the
//    IndexedDB outbox instead, and personal API responses don't belong in a cache.
//  - Content packs live in IndexedDB (src/lib/content/packs.ts), not here.
import { defaultCache } from "@serwist/next/worker";
import type { PrecacheEntry, SerwistGlobalConfig } from "serwist";
import { NetworkOnly, Serwist } from "serwist";

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: [
    { matcher: ({ url }) => url.hostname.endsWith(".supabase.co"), handler: new NetworkOnly() },
    { matcher: ({ url, sameOrigin }) => sameOrigin && (url.pathname.startsWith("/api/") || url.pathname.startsWith("/packs/")), handler: new NetworkOnly() },
    ...defaultCache,
  ],
  fallbacks: {
    entries: [{ url: "/~offline", matcher: ({ request }) => request.destination === "document" }],
  },
});

serwist.addEventListeners();
