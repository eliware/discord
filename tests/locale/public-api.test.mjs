import publicLocaleApi from "../../src/locale/public-api.mjs";

describe("public locale API", () => {
  it("exposes the shared locale store and lookup", () => {
    expect(Object.keys(publicLocaleApi).sort()).toEqual(["clearLocales", "locales", "msg"]);
    expect(publicLocaleApi.locales).toEqual(expect.any(Object));
    expect(publicLocaleApi.clearLocales).toEqual(expect.any(Function));
    expect(publicLocaleApi.msg).toEqual(expect.any(Function));
  });
});
