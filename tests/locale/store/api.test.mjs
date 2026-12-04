import sharedLocaleApi from "../../../src/locale/store/api.mjs";

it("looks up messages from the shared locale API", () => {
  sharedLocaleApi.locales["en-US"] = { hello: "Hello" };
  expect(sharedLocaleApi.msg("en-US", "hello")).toBe("Hello");
  sharedLocaleApi.clearLocales();
});
