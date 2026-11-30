import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // Decks reach the browser as JSON packs (src/lib/content/packs.ts), never as
    // bundled TypeScript. Browser-side code may import content types and the
    // pure helpers in @/content/levels and @/content/assemble only.
    files: ["src/components/**/*.{ts,tsx}", "src/lib/**/*.{ts,tsx}", "src/app/**/*.tsx"],
    ignores: [
      "**/*.test.ts",
      // Server-only modules (route handlers, server components) may read the TS source.
      "src/lib/translate/server.ts",
      "src/lib/translate/freePipeline.ts",
      "src/app/**/page.tsx",
      "src/app/**/layout.tsx",
    ],
    rules: {
      "@typescript-eslint/no-restricted-imports": [
        "error",
        {
          paths: [{ name: "@/content", message: "Browser code loads content from packs: use @/lib/content/packs (and @/content/levels for AVAILABLE_LEVELS).", allowTypeImports: true }],
          patterns: [
            {
              group: ["@/content/*/**", "@/content/index", "@/content/sources", "../content/*", "../../content/*"],
              message: "Deck files are bundled into packs, never imported by browser code.",
              allowTypeImports: true,
            },
          ],
        },
      ],
    },
  },
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
