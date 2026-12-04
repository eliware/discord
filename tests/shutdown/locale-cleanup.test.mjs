import { jest } from "@jest/globals";
import cleanupShutdownLocales from "../../src/shutdown/locale-cleanup.mjs";
import sharedLocaleStore from "../../src/locale/store/api.mjs";

describe("cleanupShutdownLocales", () => {
  it("runs the supplied locale cleanup", () => {
    const clearLocalesFn = jest.fn();
    cleanupShutdownLocales(clearLocalesFn);
    expect(clearLocalesFn).toHaveBeenCalledTimes(1);
  });

  it("keeps the shared locale store when no client cleanup is supplied", () => {
    sharedLocaleStore.locales["en-US"] = { hello: "Hello" };
    cleanupShutdownLocales();
    expect(sharedLocaleStore.locales["en-US"]).toEqual({ hello: "Hello" });
    sharedLocaleStore.clearLocales();
  });
});
