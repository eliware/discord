import resolveLocaleDirectory from "../../../src/locale/discovery/directory.mjs";

it("resolves the default locale directory", () => {
  expect(resolveLocaleDirectory()).toEqual(expect.any(String));
});

it("keeps a supplied locale directory", () => {
  expect(resolveLocaleDirectory("/app/locales")).toBe("/app/locales");
});
