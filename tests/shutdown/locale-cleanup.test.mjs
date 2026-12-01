import { jest } from "@jest/globals";
import cleanupShutdownLocales from "../../src/shutdown/locale-cleanup.mjs";
import publicLocaleApi from "../../src/locale/public-api.mjs";

describe("cleanupShutdownLocales", () => {
  it("runs the supplied locale cleanup", () => {
    const clearLocalesFn = jest.fn();
    cleanupShutdownLocales(clearLocalesFn);
    expect(clearLocalesFn).toHaveBeenCalledTimes(1);
  });

  it("does nothing when no client locale cleanup is supplied", () => {
    publicLocaleApi.locales["test-locale"] = { hello: "Hello" };
    cleanupShutdownLocales();
    expect(publicLocaleApi.locales["test-locale"]).toEqual({ hello: "Hello" });
    publicLocaleApi.clearLocales();
  });
});
