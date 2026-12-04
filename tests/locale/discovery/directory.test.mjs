import resolveLocaleDirectory from "../../../src/locale/discovery/directory.mjs";

it("keeps a supplied locale directory", () => {
  expect(resolveLocaleDirectory("/app/locales")).toBe("/app/locales");
});
