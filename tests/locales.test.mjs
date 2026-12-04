import { jest } from "@jest/globals";
import { clearLocales, locales, msg } from "../src/locales.mjs";
import * as localeApi from "../src/locales.mjs";
import publicLocaleApi from "../src/locale/public-api.mjs";
import setupLocales from "../src/locale/setup-api.mjs";

describe("locales.mjs", () => {
  afterEach(() => clearLocales());

  it("exports the locale setup and lookup functions", () => {
    expect(Object.keys(localeApi).sort()).toEqual([
      "clearLocales",
      "locales",
      "msg",
      "setupLocales",
    ]);
  });

  it("exposes the shared locale store and lookup", () => {
    expect(Object.keys(publicLocaleApi).sort()).toEqual(["clearLocales", "locales", "msg"]);
    expect(publicLocaleApi.locales).toEqual(expect.any(Object));
    expect(publicLocaleApi.clearLocales).toEqual(expect.any(Function));
    expect(publicLocaleApi.msg).toEqual(expect.any(Function));
  });

  it("forwards app folder and file options to locale setup", () => {
    const localesDir = "/consumer/locales";
    const fsLib = {
      existsSync: jest.fn(() => true),
      readdirSync: jest.fn(() => ["en-US.json"]),
      readFileSync: jest.fn(() => '{"hello":"Hello"}'),
    };
    const result = setupLocales({ localesDir, fsLib });

    expect(fsLib.readdirSync).toHaveBeenCalledWith(localesDir);
    expect(fsLib.readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
    expect(result).toEqual({ msg, loadedLocales: ["en-US"] });
    expect(msg("en-US", "hello")).toBe("Hello");
    expect(locales).toEqual({ "en-US": { hello: "Hello" } });
  });
});
