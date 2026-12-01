import * as localeApi from "../../src/locales.mjs";

describe("locale API", () => {
  it("exports the locale setup and lookup functions", () => {
    expect(Object.keys(localeApi).sort()).toEqual([
      "clearLocales",
      "locales",
      "msg",
      "setupLocales",
    ]);
  });
});
