import { jest } from "@jest/globals";
import replaceLocaleStore from "../../../src/locale/store/setup.mjs";

const loadLocaleSetupFiles = jest.fn(() => []);
jest.unstable_mockModule("../../../src/locale/setup/file-loader.mjs", () => ({
  default: loadLocaleSetupFiles,
}));
const { default: sharedLocaleStore } = await import("../../../src/locale/store/api.mjs");
const { clearLocales, locales } = sharedLocaleStore;
const setupLocaleStore = (await import("../../../src/locale/setup/loader.mjs")).default;

describe("setupLocaleStore", () => {
  const setupStore = jest.fn(replaceLocaleStore);

  afterEach(() => {
    loadLocaleSetupFiles.mockReset().mockReturnValue([]);
    setupStore.mockReset().mockImplementation(replaceLocaleStore);
    clearLocales();
  });

  it("stores definitions returned by the file loader", () => {
    locales.stale = { old: "value" };
    const loaded = [["en-US", { hello: "Hello" }]];
    loadLocaleSetupFiles.mockReturnValue(loaded);
    const msg = jest.fn();
    const log = { error: jest.fn() };

    const result = setupLocaleStore({
      localesDir: "/locales",
      fsLib: {},
      log,
      msg,
      locales,
      clearLocalesFn: clearLocales,
      setupStore,
    });

    expect(loadLocaleSetupFiles).toHaveBeenCalledWith({
      localesDir: "/locales",
      fsLib: {},
      log,
      discoverFiles: undefined,
      readFiles: undefined,
      loadDefinitions: undefined,
    });
    expect(setupStore).toHaveBeenCalledWith({ locales, loaded, clearLocalesFn: clearLocales });
    expect(locales).toEqual({ "en-US": { hello: "Hello" } });
    expect(result).toEqual({ msg, loadedLocales: ["en-US"] });
  });

  it("uses the store result when the file loader returns no definitions", () => {
    const msg = jest.fn();

    expect(setupLocaleStore({ locales, clearLocalesFn: clearLocales, msg, setupStore })).toEqual({
      msg,
      loadedLocales: [],
    });
    expect(setupStore).toHaveBeenCalledWith({ locales, loaded: [], clearLocalesFn: clearLocales });
  });
});
