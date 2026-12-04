import { jest } from "@jest/globals";
import cleanupShutdownLocales from "../../src/shutdown/locale-cleanup.mjs";
import sharedLocaleStore from "../../src/locale/api.mjs";

describe("cleanupShutdownLocales", () => {
  it("runs the supplied locale cleanup", () => {
    const clearLocalesFn = jest.fn();
    cleanupShutdownLocales(clearLocalesFn);
    expect(clearLocalesFn).toHaveBeenCalledTimes(1);
  });

  it("does nothing when no client locale cleanup is supplied", () => {
    sharedLocaleStore.locales["test-locale"] = { hello: "Hello" };
    cleanupShutdownLocales();
    expect(sharedLocaleStore.locales["test-locale"]).toEqual({ hello: "Hello" });
    sharedLocaleStore.clearLocales();
  });
});
