import validateContextPolicy from "../../../src/client/context/policy.mjs";

it("allows context keys outside the reserved set", () => {
  expect(() => validateContextPolicy({ app: true })).not.toThrow();
});
