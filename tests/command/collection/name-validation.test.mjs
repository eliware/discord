import validateCommandName from "../../../src/command/collection/name-validation.mjs";

describe("validateCommandName", () => {
  it.each([undefined, 1, "", "x".repeat(33), "Help", "Éclair", "has space", "bad!", "bad'"])(
    "rejects invalid name %#",
    (name) => {
      expect(validateCommandName(name)).toBe("name must use 1-32 valid Discord command characters");
    },
  );

  it.each(["Θήτα", "θήτα", "café", "।", "฿", "ा", "क่", "ส्"])(
    "rejects invalid Unicode policy input %#",
    (name) => {
      expect(validateCommandName(name)).toBe("name must use 1-32 valid Discord command characters");
    },
  );

  it.each(["नमस्ते", "สวัสดี"])("accepts supported Unicode script input %#", (name) => {
    expect(validateCommandName(name)).toBeNull();
  });
});
