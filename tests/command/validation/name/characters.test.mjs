import hasValidCommandNameCharacters from "../../../../src/command/validation/name/characters.mjs";

it("accepts valid Discord command characters within the length limit", () => {
  expect(hasValidCommandNameCharacters("help_me-2ʼ")).toBe(true);
  expect(hasValidCommandNameCharacters("x".repeat(32))).toBe(true);
  expect(hasValidCommandNameCharacters("नमस्ते")).toBe(true);
  expect(hasValidCommandNameCharacters("θήτα")).toBe(true);
  expect(hasValidCommandNameCharacters("สวัสดี")).toBe(true);
});

it.each([undefined, 1, "", "x".repeat(33), "has space", "bad!", "Θήτα", "।", "฿", "ा"])(
  "rejects invalid Discord command characters %#",
  (name) => {
    expect(hasValidCommandNameCharacters(name)).toBe(false);
  },
);
