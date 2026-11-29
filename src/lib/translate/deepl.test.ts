import { describe, expect, it, vi } from "vitest";
import { classifyDeepL, deeplEndpoint, deeplRequest } from "./deepl";
vi.mock("server-only", () => ({}));
const { detectLanguage } = await import("./freePipeline");

describe("DeepL requests", () => {
  it("uses the free endpoint for :fx keys", () => {
    expect(deeplEndpoint("abc:fx")).toBe("https://api-free.deepl.com/v2/translate");
    expect(deeplEndpoint("abc")).toBe("https://api.deepl.com/v2/translate");
  });
  it("batches texts into one JSON request with the auth header", () => {
    const { url, init } = deeplRequest("k:fx", ["駐車場", "車"], "MY", "JA");
    expect(url).toContain("api-free");
    expect((init.headers as Record<string, string>).Authorization).toBe("DeepL-Auth-Key k:fx");
    expect(JSON.parse(init.body as string)).toEqual({ text: ["駐車場", "車"], target_lang: "MY", source_lang: "JA" });
  });
  it("maps errors to learner codes with a diagnosis", () => {
    expect(classifyDeepL(403, "")).toMatchObject({ code: "unavailable", hint: "Invalid DeepL API key" });
    expect(classifyDeepL(456, "")).toMatchObject({ code: "unavailable", hint: "DeepL monthly character quota used up" });
    expect(classifyDeepL(400, "Value for 'target_lang' not supported.").hint).toMatch(/^DeepL request error 400/);
  });
});

describe("detectLanguage", () => {
  it("goes by the dominant script", () => {
    expect(detectLanguage("うれしい")).toBe("ja");
    expect(detectLanguage("ဝမ်းသာတယ်")).toBe("my");
    expect(detectLanguage("I'm happy")).toBe("en");
    expect(detectLanguage("ကျွန်တော် 日本 ကို သွားချင်တယ်")).toBe("my");
  });
});
