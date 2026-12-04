import resolveDefaultLocalesDir from "../../../src/locale/discovery/path.mjs";

it("resolves the default locale directory", () => {
  expect(resolveDefaultLocalesDir()).toEqual(expect.any(String));
});
