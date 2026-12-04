import { jest } from "@jest/globals";
import { clearLocales, locales, msg } from "../src/locales.mjs";
import * as localeApi from "../src/locales.mjs";
import { setupLocales } from "../src/locales.mjs";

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
    expect(result).toEqual({ msg: expect.any(Function), loadedLocales: ["en-US"] });
    expect(result.msg("en-US", "hello")).toBe("Hello");
    expect(msg("en-US", "hello")).toBe("Hello");
    expect(locales).toEqual({ "en-US": { hello: "Hello" } });
  });

  it("uses default options when none are provided", () => {
    expect(setupLocales()).toEqual({ msg: expect.any(Function), loadedLocales: [] });
  });
});
