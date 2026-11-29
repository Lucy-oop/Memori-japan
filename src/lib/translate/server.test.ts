import { describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
const { classifyApiError } = await import("./server");

describe("classifyApiError", () => {
  it("names the cause for the server log and maps it to a learner-facing code", () => {
    const credits = classifyApiError(400, "Your credit balance is too low to access the Anthropic API.", "claude-haiku-5-5");
    expect([credits.code, credits.hint]).toEqual(["unavailable", "Insufficient Anthropic credits"]);
    expect(classifyApiError(401, "invalid x-api-key", "m").hint).toBe("Invalid API key");
    expect(classifyApiError(404, "model not found", "claude-x").hint).toContain("claude-x");
    expect(classifyApiError(400, "output_config.format.schema: bad", "m")).toMatchObject({ code: "failed" });
    expect(classifyApiError(400, "output_config.format.schema: bad", "m").hint).toMatch(/^Schema\/request error/);
    expect(classifyApiError(529, "Overloaded", "m").code).toBe("unavailable");
    expect(classifyApiError(undefined, "ECONNRESET", "m").hint).toMatch(/Network/);
  });
});
