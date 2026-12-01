import createLocaleLookup from "../../src/locale/lookup.mjs";

describe("createLocaleLookup", () => {
  it("uses default arguments for fallback text and logging", () => {
    const msg = createLocaleLookup({ "en-US": { hello: "Hello" } });
    expect(msg("en-US", "hello")).toBe("Hello");
  });
});
