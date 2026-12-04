import hasValidCommandNameCharacters from "../../../../src/command/validation/name/characters.mjs";

it("accepts lowercase letters, numbers, and allowed punctuation", () => {
  expect(hasValidCommandNameCharacters("help_me-2ʼ")).toBe(true);
});

it("rejects unsupported characters", () => {
  expect(hasValidCommandNameCharacters("bad!")).toBe(false);
});

it.each(["", "x".repeat(33)])(
  "checks supported characters outside the length policy %#",
  (name) => {
    expect(hasValidCommandNameCharacters(name)).toBe(true);
  },
);
