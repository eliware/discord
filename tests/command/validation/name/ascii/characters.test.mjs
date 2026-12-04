import hasValidAsciiNameCharacters from "../../../../../src/command/validation/name/ascii/characters.mjs";

it("accepts lowercase letters, digits, and allowed punctuation", () => {
  expect(hasValidAsciiNameCharacters("a")).toBe(true);
  expect(hasValidAsciiNameCharacters("7")).toBe(true);
  expect(hasValidAsciiNameCharacters("_")).toBe(true);
  expect(hasValidAsciiNameCharacters("A")).toBe(false);
  expect(hasValidAsciiNameCharacters("!")).toBe(false);
});
