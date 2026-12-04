import { clearLocales, locales, msg } from "../../src/locale/api.mjs";

it("exposes locale clearing, storage, and message lookup", () => {
  expect(clearLocales).toEqual(expect.any(Function));
  expect(locales).toEqual(expect.any(Object));
  expect(msg).toEqual(expect.any(Function));
});
