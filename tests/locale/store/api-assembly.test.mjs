import assembleLocaleApi from "../../../src/locale/store/api-assembly.mjs";

it("assembles locale store methods and message lookup", () => {
  const store = { locales: { "en-US": { hello: "Hello" } }, clearLocales: () => {} };
  const api = assembleLocaleApi(store);

  expect(api.locales).toBe(store.locales);
  expect(api.clearLocales).toBe(store.clearLocales);
  expect(api.msg("en-US", "hello")).toBe("Hello");
});
