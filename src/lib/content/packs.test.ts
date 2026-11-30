import { IDBFactory } from "fake-indexeddb";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { PACK_SCHEMA, type LevelPack } from "@/content/assemble";

const pack = (tag: string): LevelPack => ({
  schema: PACK_SCHEMA,
  content: { level: "N3", kanji: [{ id: tag } as never], goi: [], grammar: [] },
  furigana: { x: tag },
});

let files: Record<string, unknown>;
let online: boolean;
const fetchMock = vi.fn(async (url: string) => {
  if (!online) throw new TypeError("Failed to fetch");
  const body = files[url];
  return { ok: body !== undefined, status: body ? 200 : 404, json: async () => body } as Response;
});

async function freshModule() {
  vi.resetModules(); // new page load: empty memory, same IndexedDB
  return import("./packs");
}

beforeEach(() => {
  globalThis.indexedDB = new IDBFactory();
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockClear();
  online = true;
  files = {
    "/packs/manifest.json": { schema: PACK_SCHEMA, levels: { N3: { file: "n3.aaa.json", hash: "aaa", bytes: 1 } } },
    "/packs/n3.aaa.json": pack("v1"),
  };
});

describe("content packs", () => {
  it("downloads a level once, then serves it from IndexedDB, even offline", async () => {
    const first = await freshModule();
    expect((await first.loadLevel("N3")).kanji[0].id).toBe("v1");
    expect(fetchMock).toHaveBeenCalledWith("/packs/n3.aaa.json");

    online = false;
    fetchMock.mockClear();
    const later = await freshModule();
    expect((await later.loadLevel("N3")).kanji[0].id).toBe("v1");
    expect(await later.loadFurigana("N3")).toEqual({ x: "v1" });
  });

  it("swaps in a new pack when the manifest hash changes", async () => {
    await (await freshModule()).loadLevel("N3");
    files["/packs/manifest.json"] = { schema: PACK_SCHEMA, levels: { N3: { file: "n3.bbb.json", hash: "bbb", bytes: 1 } } };
    files["/packs/n3.bbb.json"] = pack("v2");

    const next = await freshModule();
    expect((await next.loadLevel("N3")).kanji[0].id).toBe("v1"); // cached copy at once
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledWith("/packs/n3.bbb.json"));
    await vi.waitFor(async () => expect((await next.loadLevel("N3")).kanji[0].id).toBe("v2"));
  });

  it("is empty (not stuck) offline before the first download, and retries later", async () => {
    online = false;
    const m = await freshModule();
    expect((await m.loadLevel("N3")).kanji).toEqual([]);
    online = true;
    expect((await m.loadLevel("N3")).kanji[0].id).toBe("v1");
  });

  it("returns an empty level for levels without a pack", async () => {
    expect((await (await freshModule()).loadLevel("N5")).kanji).toEqual([]);
  });
});
