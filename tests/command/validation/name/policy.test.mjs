import isValidCommandNamePolicy from "../../../../src/command/validation/name/policy.mjs";

it("accepts names with one to thirty-two characters", () => {
  expect(isValidCommandNamePolicy("a")).toBe(true);
  expect(isValidCommandNamePolicy("x".repeat(32))).toBe(true);
});

it.each([undefined, 1, "", "x".repeat(33)])("rejects invalid name length or type %#", (name) => {
  expect(isValidCommandNamePolicy(name)).toBe(false);
});
