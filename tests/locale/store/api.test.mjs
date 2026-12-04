import sharedLocaleApi from "../../../src/locale/store/api.mjs";

it("assembles store methods and message lookup", () => {
  expect(sharedLocaleApi.locales).toEqual(expect.any(Object));
  expect(sharedLocaleApi.clearLocales).toEqual(expect.any(Function));
  expect(sharedLocaleApi.msg).toEqual(expect.any(Function));
});

it("clears locale maps from the shared store", () => {
  sharedLocaleApi.locales["en-US"] = { hello: "Hello" };
  sharedLocaleApi.clearLocales();
  expect(sharedLocaleApi.locales).toEqual({});
});
