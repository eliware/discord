import { jest } from "@jest/globals";
import loadLocaleFile from "../../../src/locale/file/loader.mjs";

it("returns one locale file when reading succeeds", () => {
  const readFile = jest.fn(() => ({ file: "en-US.json", content: "{}" }));
  expect(loadLocaleFile({ file: "en-US.json", readFile })).toEqual({
    file: "en-US.json",
    content: "{}",
  });
});

it("uses the default reader and logger", () => {
  const readFileSync = jest.fn(() => "{}");
  expect(
    loadLocaleFile({
      file: "en-US.json",
      localesDir: "/locales",
      fsLib: { readFileSync },
    }),
  ).toEqual({ file: "en-US.json", content: "{}" });
  expect(readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
});

it("reports a read failure and returns no file", () => {
  const error = new Error("read failed");
  const log = { error: jest.fn() };
  expect(
    loadLocaleFile({
      file: "en-US.json",
      log,
      readFile: () => {
        throw error;
      },
    }),
  ).toBeUndefined();
  expect(log.error).toHaveBeenCalledWith("Failed to load or parse locale file en-US.json:", error);
});
