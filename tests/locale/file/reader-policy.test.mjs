import { jest } from "@jest/globals";
import readLocaleFileWithPolicy from "../../../src/locale/file/reader-policy.mjs";

it("reads file content with the supplied reader", () => {
  const readFile = jest.fn(() => "{}");
  const fsLib = {};
  expect(
    readLocaleFileWithPolicy({ file: "en-US.json", localesDir: "/locales", fsLib, readFile }),
  ).toEqual({
    result: "{}",
  });
  expect(readFile).toHaveBeenCalledWith({ file: "en-US.json", localesDir: "/locales", fsLib });
});

it("reports a file read error", () => {
  const error = new Error("read failed");
  const log = { error: jest.fn() };
  expect(
    readLocaleFileWithPolicy({
      file: "en-US.json",
      log,
      readFile: () => {
        throw error;
      },
    }),
  ).toBeUndefined();
  expect(log.error).toHaveBeenCalledWith("Failed to load or parse locale file en-US.json:", error);
});
