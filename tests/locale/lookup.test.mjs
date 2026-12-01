import { jest } from "@jest/globals";
import createLocaleLookup from "../../src/locale/lookup.mjs";

describe("createLocaleLookup", () => {
  it("creates a lookup function for a locale map", () => {
    const msg = createLocaleLookup({ "en-US": { hello: "Hello" } });
    expect(msg("en-US", "hello", "fallback")).toBe("Hello");
  });

  it("uses the default fallback text", () => {
    const log = { error: jest.fn(), warn: jest.fn() };
    expect(createLocaleLookup({ "en-US": {} })("en-US", "missing", undefined, log)).toBe(
      "An important error occurred.",
    );
  });

  it("uses default arguments for a successful lookup", () => {
    expect(createLocaleLookup({ "en-US": { hello: "Hello" } })("en-US", "hello")).toBe("Hello");
  });
});
