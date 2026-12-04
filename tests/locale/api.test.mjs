import sharedLocaleStore from "../../src/locale/api.mjs";
import cleanupShutdownLocales from "../../src/shutdown/locale-cleanup.mjs";

it("clears the shared locale store", () => {
  sharedLocaleStore.locales["en-US"] = { hello: "Hello" };
  sharedLocaleStore.clearLocales();
  expect(sharedLocaleStore.locales).toEqual({});
});

it("keeps shared locale data when shutdown has no client cleanup", () => {
  sharedLocaleStore.locales["en-US"] = { hello: "Hello" };
  cleanupShutdownLocales();
  expect(sharedLocaleStore.locales["en-US"]).toEqual({ hello: "Hello" });
  sharedLocaleStore.clearLocales();
});
