// Builds the browser's content packs from the TypeScript source:
//   public/packs/<level>.<hash>.json   (immutable, content-hashed)
//   public/packs/manifest.json         (which file is current for each level)
// Runs before `next dev` and `next build` (npm predev / prebuild). Output is
// gitignored: the TypeScript in src/content is the reviewed source of truth.
import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { assembleLevel, PACK_SCHEMA, type LevelPack, type PackManifest } from "../src/content/assemble";
import { AVAILABLE_LEVELS } from "../src/content/levels";
import { LEVEL_SOURCES } from "../src/content/sources";

const out = join(process.cwd(), "public", "packs");
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) if (f.endsWith(".json")) rmSync(join(out, f));

const manifest: PackManifest = { schema: PACK_SCHEMA, levels: {} };
for (const level of AVAILABLE_LEVELS) {
  const source = LEVEL_SOURCES[level];
  if (!source) throw new Error(`${level} is in AVAILABLE_LEVELS but has no entry in LEVEL_SOURCES`);
  const pack: LevelPack = {
    schema: PACK_SCHEMA,
    content: assembleLevel(level, await source.modules()),
    furigana: await source.furigana(),
  };
  const json = JSON.stringify(pack);
  const hash = createHash("sha256").update(json).digest("hex").slice(0, 12);
  const file = `${level.toLowerCase()}.${hash}.json`;
  writeFileSync(join(out, file), json);
  manifest.levels[level] = { file, hash, bytes: Buffer.byteLength(json) };
  console.log(`packs: ${file} (${(Buffer.byteLength(json) / 1024).toFixed(0)} KB)`);
}
writeFileSync(join(out, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
