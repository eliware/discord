import { jest } from "@jest/globals";
import createLocaleStoreResult from "../../../src/locale/setup/store-result.mjs";

describe("createLocaleStoreResult", () => {
  it("replaces the store and returns loaded locale names", () => {
    const locales = { "en-US": {} };
    const loaded = [["en-US", {}]];
    const clearLocalesFn = jest.fn();
    const msg = jest.fn();
    const setupStore = jest.fn();

    expect(createLocaleStoreResult({ locales, loaded, clearLocalesFn, msg, setupStore })).toEqual({
      msg,
      loadedLocales: ["en-US"],
    });
    expect(setupStore).toHaveBeenCalledWith({ locales, loaded, clearLocalesFn });
  });

  it("uses the default store replacement helper", () => {
    const locales = {};
    const clearLocalesFn = () => {
      for (const key of Object.keys(locales)) delete locales[key];
    };
    expect(
      createLocaleStoreResult({
        locales,
        loaded: [["en-US", { hello: "Hello" }]],
        clearLocalesFn,
      }),
    ).toEqual({ msg: undefined, loadedLocales: ["en-US"] });
    expect(locales).toEqual({ "en-US": { hello: "Hello" } });
  });
});
