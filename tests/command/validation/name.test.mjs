import validateCommandName from "../../../src/command/validation/name.mjs";

describe("validateCommandName", () => {
  it.each([undefined, 1, "", "x".repeat(33), "Help", "Éclair", "has space", "bad!", "bad'"])(
    "rejects invalid name %#",
    (name) => {
      expect(validateCommandName(name)).toBe("name must use 1-32 valid Discord command characters");
    },
  );
});
