import { jest } from "@jest/globals";
import loadLocaleFile from "../../../src/locale/file/loader.mjs";

it("returns one locale file when reading succeeds", () => {
  const readFile = jest.fn(() => ({ file: "en-US.json", content: "{}" }));
  expect(loadLocaleFile({ file: "en-US.json", readFile })).toEqual({
    file: "en-US.json",
    content: "{}",
  });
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
