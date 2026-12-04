import publicLocaleApi from "../../src/locale/api.mjs";
import sharedLocaleApi from "../../src/locale/store/api.mjs";

it("exposes the assembled shared locale API", () => {
  expect(publicLocaleApi).toBe(sharedLocaleApi);
});
