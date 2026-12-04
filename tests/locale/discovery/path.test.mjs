import resolveLocaleDirectory from "../../../src/locale/discovery/path.mjs";

it("resolves the default locale directory", () => {
  expect(resolveLocaleDirectory()).toEqual(expect.any(String));
});

it("keeps an explicit locale directory", () => {
  expect(resolveLocaleDirectory("/app/locales")).toBe("/app/locales");
});
