import { beforeEach, describe, expect, it, vi } from "vitest";
import { createOutbox } from "./outbox";

const mem = new Map<string, string>();
beforeEach(() => {
  mem.clear();
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, v),
    removeItem: (k: string) => void mem.delete(k),
  });
});

describe("outbox", () => {
  it("push returns before the network answers, then sends in order", async () => {
    const sent: number[] = [];
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    const box = createOutbox<number>("k1", async (n) => {
      await gate;
      sent.push(n);
    });
    box.push(1);
    box.push(2); // pushed while the first send is still in flight
    expect(box.pending()).toEqual([1, 2]);
    expect(sent).toEqual([]);
    release();
    await box.flush();
    expect(sent).toEqual([1, 2]);
    expect(box.pending()).toEqual([]);
  });

  it("keeps unsent items when a send fails, and retries them in order later", async () => {
    let online = false;
    const sent: string[] = [];
    const box = createOutbox<string>("k2", async (s) => {
      if (!online) throw new Error("offline");
      sent.push(s);
    });
    box.push("a");
    box.push("b");
    await box.flush();
    expect(box.pending()).toEqual(["a", "b"]);
    online = true;
    await box.flush();
    expect(sent).toEqual(["a", "b"]);
    expect(box.pending()).toEqual([]);
  });
});
