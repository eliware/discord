import sharedLocaleStore from "../../src/locale/api.mjs";

it("looks up messages from the shared locale API", () => {
  sharedLocaleStore.locales["en-US"] = { hello: "Hello" };
  expect(sharedLocaleStore.msg("en-US", "hello")).toBe("Hello");
  sharedLocaleStore.clearLocales();
});
