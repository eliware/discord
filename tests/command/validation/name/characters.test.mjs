import hasValidCommandNameCharacters from "../../../../src/command/validation/name/characters.mjs";

it("accepts lowercase letters, numbers, and allowed punctuation", () => {
  expect(hasValidCommandNameCharacters("help_me-2ʼ")).toBe(true);
});

it.each(["", "x".repeat(33), "bad!", 42])("rejects invalid character inputs %#", (name) => {
  expect(hasValidCommandNameCharacters(name)).toBe(false);
});
