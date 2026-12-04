import cleanupShutdownLocales from "../../src/shutdown/locale-cleanup.mjs";

import sharedLocaleStore from "../../src/locale/api.mjs";

it("keeps shared locale data when shutdown has no client cleanup", () => {
  sharedLocaleStore.locales["en-US"] = { hello: "Hello" };
  cleanupShutdownLocales();
  expect(sharedLocaleStore.locales["en-US"]).toEqual({ hello: "Hello" });
  sharedLocaleStore.clearLocales();
});
