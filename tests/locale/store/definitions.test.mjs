import storeLocaleDefinitions from "../../../src/locale/store/definitions.mjs";

describe("storeLocaleDefinitions", () => {
  it("stores loaded locale definitions", () => {
    const locales = {};
    storeLocaleDefinitions({ locales, loaded: [["en-US", { hello: "Hello" }]] });
    expect(locales).toEqual({ "en-US": { hello: "Hello" } });
  });

  it("stores a locale named __proto__ as an own property", () => {
    const locales = {};
    storeLocaleDefinitions({ locales, loaded: [["__proto__", { hello: "Hello" }]] });
    expect(Object.hasOwn(locales, "__proto__")).toBe(true);
    expect(locales.__proto__).toEqual({ hello: "Hello" });
  });
});
