import { jest } from "@jest/globals";
import loadLocaleFiles from "../../src/locale/load-files.mjs";

describe("loadLocaleFiles", () => {
  it("loads each file and filters failed results", () => {
    const loadFile = jest
      .fn()
      .mockReturnValueOnce({ file: "en-US.json", content: "{}" })
      .mockReturnValueOnce(undefined);
    expect(loadLocaleFiles({ files: ["en-US.json", "fr-FR.json"], loadFile })).toEqual([
      { file: "en-US.json", content: "{}" },
    ]);
    expect(loadFile).toHaveBeenCalledTimes(2);
  });

  it("uses the default reader", () => {
    const fsLib = { readFileSync: jest.fn(() => "{}") };
    expect(loadLocaleFiles({ files: ["en-US.json"], localesDir: "/locales", fsLib })).toEqual([
      { file: "en-US.json", content: "{}" },
    ]);
  });

  it("reports failures from the default reader", () => {
    const error = new Error("read failed");
    const fsLib = {
      readFileSync: jest.fn(() => {
        throw error;
      }),
    };
    const log = { error: jest.fn() };

    expect(loadLocaleFiles({ files: ["en-US.json"], localesDir: "/locales", fsLib, log })).toEqual(
      [],
    );
    expect(log.error).toHaveBeenCalledWith(
      "Failed to load or parse locale file en-US.json:",
      error,
    );
  });
});
