import discoverLocaleFilesByPolicy from "../../../src/locale/discovery/policy.mjs";

it("resolves and filters locale files through directory helpers", () => {
  expect(
    discoverLocaleFilesByPolicy({
      localesDir: "/app/locales",
      readDirectory: () => ["en-US.json", "notes.txt"],
    }),
  ).toEqual({ files: ["en-US.json"], localesDir: "/app/locales" });
});

it("uses default options when none are supplied", () => {
  const result = discoverLocaleFilesByPolicy();

  expect(result.localesDir).toEqual(expect.any(String));
  expect(result.files).toEqual(expect.any(Array));
});
