import sharedLocaleApi from "../../../src/locale/store/api.mjs";

it("assembles store methods and message lookup", () => {
  expect(sharedLocaleApi.locales).toEqual(expect.any(Object));
  expect(sharedLocaleApi.clearLocales).toEqual(expect.any(Function));
  expect(sharedLocaleApi.msg).toEqual(expect.any(Function));
});
