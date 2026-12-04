import isLowercaseCommandName from "../../../../src/command/validation/name/case-policy.mjs";

it("accepts lowercase command names", () => {
  expect(isLowercaseCommandName("help")).toBe(true);
  expect(isLowercaseCommandName("éclair")).toBe(true);
});

it("rejects non-string and uppercase command names", () => {
  expect(isLowercaseCommandName(undefined)).toBe(false);
  expect(isLowercaseCommandName("HasUppercase")).toBe(false);
  expect(isLowercaseCommandName("Éclair")).toBe(false);
});
