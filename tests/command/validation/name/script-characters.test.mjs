import hasValidScriptNameCharacters from "../../../../src/command/validation/name/script-characters.mjs";

it("accepts supported scripts and matching combining marks", () => {
  expect(hasValidScriptNameCharacters("नमस्ते")).toBe(true);
  expect(hasValidScriptNameCharacters("สวัสดี")).toBe(true);
});

it("rejects unsupported and mismatched script characters", () => {
  expect(hasValidScriptNameCharacters("Θήτα")).toBe(false);
  expect(hasValidScriptNameCharacters("क่")).toBe(false);
  expect(hasValidScriptNameCharacters("स่")).toBe(false);
});
