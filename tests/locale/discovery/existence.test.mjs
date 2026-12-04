import localeDirectoryExists from "../../../src/locale/discovery/existence.mjs";

it("checks whether the locale directory exists", () => {
  expect(localeDirectoryExists({ localesDir: "/locales", fsLib: { existsSync: () => true } })).toBe(
    true,
  );
  expect(
    localeDirectoryExists({ localesDir: "/locales", fsLib: { existsSync: () => false } }),
  ).toBe(false);
});

it("assumes the directory exists when no existence check is available", () => {
  expect(localeDirectoryExists({ localesDir: "/locales" })).toBe(true);
});
