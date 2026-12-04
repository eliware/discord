import normalizeLocaleFileResult from "../../../src/locale/file/result.mjs";

it("wraps locale content with its file name", () => {
  expect(normalizeLocaleFileResult({ file: "en-US.json", result: "{}" })).toEqual({
    file: "en-US.json",
    content: "{}",
  });
});

it("preserves an object result", () => {
  const result = { file: "en-US.json", content: {} };
  expect(normalizeLocaleFileResult({ file: "en-US.json", result })).toBe(result);
});
