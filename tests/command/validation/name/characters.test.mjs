import hasValidCommandNameCharacters from "../../../../src/command/validation/name/characters.mjs";

it("accepts lowercase letters, numbers, and allowed punctuation", () => {
  expect(hasValidCommandNameCharacters("help_me-2ʼ")).toBe(true);
});

it("rejects unsupported characters", () => {
  expect(hasValidCommandNameCharacters("bad!")).toBe(false);
  expect(hasValidCommandNameCharacters("A")).toBe(false);
});

it("accepts ASCII names when every character follows the allowed rules", () => {
  expect(hasValidCommandNameCharacters("0_9-z")).toBe(true);
  expect(hasValidCommandNameCharacters("z!")).toBe(false);
});
