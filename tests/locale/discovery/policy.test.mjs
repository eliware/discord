import discoverLocaleFilesByPolicy from "../../../src/locale/discovery/policy.mjs";

it("uses the default locale directory", () => {
  const result = discoverLocaleFilesByPolicy();

  expect(result.localesDir).toEqual(expect.any(String));
  expect(result.files).toEqual(expect.any(Array));
});

it("keeps an explicitly supplied locale directory", () => {
  expect(
    discoverLocaleFilesByPolicy({ localesDir: "/app/locales", readDirectory: () => [] }),
  ).toEqual({ files: [], localesDir: "/app/locales" });
});
