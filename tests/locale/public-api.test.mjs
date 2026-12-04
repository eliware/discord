import publicLocaleApi from "../../src/locale/public-api.mjs";

it("clears the shared locale store through its public API", () => {
  publicLocaleApi.locales["en-US"] = { hello: "Hello" };
  publicLocaleApi.clearLocales();
  expect(publicLocaleApi.locales).toEqual({});
});
