import { IDBFactory } from "fake-indexeddb";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { resetDbForTests } from "@/lib/idb";
import { createOutbox, flushOutbox, resetOutboxForTests, setSyncUser, subscribeSync, type SyncStatus } from "./outbox";

const mem = new Map<string, string>();
let online = true;

beforeEach(() => {
  globalThis.indexedDB = new IDBFactory();
  resetDbForTests();
  resetOutboxForTests();
  mem.clear();
  online = true;
  vi.stubGlobal("window", { addEventListener() {} });
  vi.stubGlobal("navigator", {
    get onLine() {
      return online;
    },
  });
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, v),
    removeItem: (k: string) => void mem.delete(k),
  });
});

describe("sync outbox (IndexedDB)", () => {
  it("push returns before the network answers; entries go out in order, across lanes", async () => {
    const sent: string[] = [];
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    const reviews = createOutbox<string>("reviews", async (x) => {
      await gate;
      sent.push(`r:${x}`);
    });
    const grammar = createOutbox<string>("grammar", async (x) => void sent.push(`g:${x}`));

    await reviews.push("1");
    await grammar.push("a");
    await reviews.push("2"); // pushed while the first send is still waiting
    expect(await reviews.pending()).toEqual(["1", "2"]);
    expect(sent).toEqual([]);

    release();
    await flushOutbox();
    expect(sent).toEqual(["r:1", "g:a", "r:2"]);
    expect(await reviews.pending()).toEqual([]);
    expect(await grammar.pending()).toEqual([]);
  });

  it("a failing lane waits (in order) without blocking the other lanes", async () => {
    let refuse = true;
    const sent: string[] = [];
    const stuck = createOutbox<string>("stuck", async (x) => {
      if (refuse) throw new Error("refused");
      sent.push(`s:${x}`);
    });
    const fine = createOutbox<string>("fine", async (x) => void sent.push(`f:${x}`));
    await stuck.push("1");
    await fine.push("a");
    await stuck.push("2");
    await flushOutbox();
    expect(sent).toEqual(["f:a"]);
    expect(await stuck.pending()).toEqual(["1", "2"]);

    refuse = false;
    await flushOutbox();
    expect(sent).toEqual(["f:a", "s:1", "s:2"]);
  });

  it("doesn't try to send while offline, and reports it", async () => {
    const send = vi.fn(async () => undefined);
    const box = createOutbox<number>("lane", send);
    const seen: SyncStatus[] = [];
    subscribeSync((s) => seen.push(s));
    online = false;
    await box.push(1);
    await flushOutbox();
    expect(send).not.toHaveBeenCalled();
    expect(seen.at(-1)).toMatchObject({ online: false, pending: 1, syncing: false });

    online = true;
    await flushOutbox();
    expect(send).toHaveBeenCalledWith(1);
    expect(seen.at(-1)).toMatchObject({ online: true, pending: 0, syncing: false });
  });

  it("moves a pre-IndexedDB localStorage queue in, once, ahead of new entries", async () => {
    mem.set("memori-sync-queue-v1", JSON.stringify(["old-1", "old-2"]));
    const sent: string[] = [];
    const box = createOutbox<string>("memori-sync-queue-v1", async (x) => void sent.push(x));
    await box.push("new");
    await flushOutbox();
    expect(sent).toEqual(["old-1", "old-2", "new"]);
    expect(mem.has("memori-sync-queue-v1")).toBe(false);
  });

  it("on a shared device, only sends and shows the signed-in learner's entries", async () => {
    const sent: string[] = [];
    const box = createOutbox<string>("lane", async (x) => void sent.push(x));
    online = false;
    setSyncUser("alice");
    await box.push("a1");
    setSyncUser("bob");
    expect(await box.pending()).toEqual([]);
    await box.push("b1");
    online = true;
    await flushOutbox();
    expect(sent).toEqual(["b1"]);

    setSyncUser("alice");
    expect(await box.pending()).toEqual(["a1"]);
    await flushOutbox();
    expect(sent).toEqual(["b1", "a1"]);
  });
});
