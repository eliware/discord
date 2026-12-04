import createLocaleStore from "../../../src/locale/store/create.mjs";
import sharedLocaleStore from "../../../src/locale/store/api.mjs";

const { clearLocales, locales } = createLocaleStore();

describe("locale store", () => {
  afterEach(() => clearLocales());

  it("clears all stored locale maps", () => {
    locales["en-US"] = { hello: "Hello" };
    locales["es-ES"] = { hello: "Hola" };
    clearLocales();
    expect(locales).toEqual({});
  });

  it("clears locale maps from the shared store", () => {
    sharedLocaleStore.locales["en-US"] = { hello: "Hello" };
    sharedLocaleStore.clearLocales();
    expect(sharedLocaleStore.locales).toEqual({});
  });

  it("stores a locale named __proto__ as an own property", () => {
    Object.defineProperty(locales, "__proto__", {
      configurable: true,
      enumerable: true,
      value: { hello: "Hello" },
      writable: true,
    });
    expect(Object.hasOwn(locales, "__proto__")).toBe(true);
    expect(locales.__proto__).toEqual({ hello: "Hello" });
  });
});
