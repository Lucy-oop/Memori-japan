// npm run ids:lock — adds newly shipped content ids to src/content/id-lock.json.
// Refuses to drop an id: removing a shipped id would orphan learners' progress.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { assembleLevel } from "../src/content/assemble";
import { collectIds, diffLock, type IdLock } from "../src/content/idLock";
import { AVAILABLE_LEVELS } from "../src/content/levels";
import { LEVEL_SOURCES } from "../src/content/sources";

const retired = new Set<string>(JSON.parse(readFileSync("src/content/retired-ids.json", "utf8")).ids);

const path = "src/content/id-lock.json";
const old: IdLock = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : {};
const levels = await Promise.all(
  // Shipped levels only: a level's ids lock when it joins AVAILABLE_LEVELS.
  AVAILABLE_LEVELS.map(async (l) => assembleLevel(l, await LEVEL_SOURCES[l]!.modules())),
);
const now = collectIds(levels);
const diff = diffLock(old, now);
// Ids listed in retired-ids.json were removed on purpose; anything else is refused.
const removed = diff.removed.filter((id) => !retired.has(id));
const { unlocked } = diff;
if (removed.length) {
  console.error(`Refusing: ${removed.length} locked id(s) are gone from the content:\n  ${removed.join("\n  ")}`);
  process.exit(1);
}
writeFileSync(path, JSON.stringify(now, null, 2) + "\n");
console.log(`id lock: ${unlocked.length} new id(s) locked`);
