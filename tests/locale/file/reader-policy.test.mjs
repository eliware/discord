import { jest } from "@jest/globals";
import resolveLocaleFileResult from "../../../src/locale/file/reader-policy.mjs";

it("normalizes string content into a locale file result", () => {
  expect(resolveLocaleFileResult({ file: "en-US.json", result: "{}" })).toEqual({
    file: "en-US.json",
    content: "{}",
  });
});

it("preserves an object result", () => {
  const result = { file: "en-US.json", content: {} };
  expect(resolveLocaleFileResult({ file: "en-US.json", result })).toBe(result);
});

it("reports a file read error", () => {
  const error = new Error("read failed");
  const log = { error: jest.fn() };
  expect(resolveLocaleFileResult({ file: "en-US.json", error, log })).toBeUndefined();
  expect(log.error).toHaveBeenCalledWith("Failed to load or parse locale file en-US.json:", error);
});
