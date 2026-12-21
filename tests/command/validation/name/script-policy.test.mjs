import hasValidScriptSequence from "../../../../src/command/validation/name/script-policy.mjs";

it("accepts supported scripts and matching combining marks", () => {
  expect(hasValidScriptSequence(Array.from("नमस्ते"), () => false)).toBe(true);
  expect(hasValidScriptSequence(Array.from("สวัสดี"), () => false)).toBe(true);
});

it("rejects unsupported and mismatched script characters", () => {
  expect(hasValidScriptSequence(Array.from("Θήτα"), () => false)).toBe(false);
  expect(hasValidScriptSequence(Array.from("क่"), () => false)).toBe(false);
  expect(hasValidScriptSequence(Array.from("स่"), () => false)).toBe(false);
});

it("rejects consecutive combining marks", () => {
  expect(hasValidScriptSequence(Array.from("काि"), () => false)).toBe(false);
});
