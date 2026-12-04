import sharedLocaleApi from "../../../src/locale/store/api.mjs";

it("looks up messages from the shared locale API", () => {
  sharedLocaleApi.locales["en-US"] = { hello: "Hello" };
  expect(sharedLocaleApi.msg("en-US", "hello")).toBe("Hello");
  sharedLocaleApi.clearLocales();
});

it("assembles store methods and message lookup", () => {
  expect(sharedLocaleApi.locales).toEqual(expect.any(Object));
  expect(sharedLocaleApi.clearLocales).toEqual(expect.any(Function));
  expect(sharedLocaleApi.msg).toEqual(expect.any(Function));
});
