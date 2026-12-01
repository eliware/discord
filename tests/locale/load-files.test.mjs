import { jest } from "@jest/globals";
import loadLocaleFiles from "../../src/locale/load-files.mjs";

describe("loadLocaleFiles", () => {
  it("reads each file and skips failures after reporting them", () => {
    const error = new Error("file read failed");
    const readFile = jest
      .fn()
      .mockReturnValueOnce({ file: "en-US.json", content: "{}" })
      .mockImplementationOnce(() => {
        throw error;
      });
    const log = { error: jest.fn() };
    expect(loadLocaleFiles({ files: ["en-US.json", "fr-FR.json"], readFile, log })).toEqual([
      { file: "en-US.json", content: "{}" },
    ]);
    expect(readFile).toHaveBeenCalledTimes(2);
    expect(log.error).toHaveBeenCalledWith(
      "Failed to load or parse locale file fr-FR.json:",
      error,
    );
  });

  it("uses the default reader", () => {
    const fsLib = { readFileSync: jest.fn(() => "{}") };
    expect(loadLocaleFiles({ files: ["en-US.json"], localesDir: "/locales", fsLib })).toEqual([
      { file: "en-US.json", content: "{}" },
    ]);
  });
});
