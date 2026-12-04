import hasValidCommandNameCharacters from "../../../../src/command/validation/name/characters.mjs";

it("accepts lowercase letters, numbers, and allowed punctuation", () => {
  expect(hasValidCommandNameCharacters("help_me-2ʼ")).toBe(true);
});

it("accepts supported scripts and matching combining marks", () => {
  expect(hasValidCommandNameCharacters("नमस्ते")).toBe(true);
  expect(hasValidCommandNameCharacters("สวัสดี")).toBe(true);
});

it("rejects unsupported characters", () => {
  expect(hasValidCommandNameCharacters("bad!")).toBe(false);
  expect(hasValidCommandNameCharacters("Θήτα")).toBe(false);
  expect(hasValidCommandNameCharacters("क่")).toBe(false);
  expect(hasValidCommandNameCharacters("स่")).toBe(false);
});
