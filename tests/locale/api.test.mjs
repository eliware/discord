import sharedLocaleStore from "../../src/locale/api.mjs";

it("clears the shared locale store", () => {
  sharedLocaleStore.locales["en-US"] = { hello: "Hello" };
  sharedLocaleStore.clearLocales();
  expect(sharedLocaleStore.locales).toEqual({});
});
