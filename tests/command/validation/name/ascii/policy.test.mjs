import hasValidAsciiName from "../../../../../src/command/validation/name/ascii/policy.mjs";

it("checks that every command name character follows the ASCII rules", () => {
  const isAsciiCharacter = (character) => /^[a-z0-9_]$/u.test(character);

  expect(hasValidAsciiName(Array.from("help_2"), isAsciiCharacter)).toBe(true);
  expect(hasValidAsciiName(Array.from("bad!"), isAsciiCharacter)).toBe(false);
});
