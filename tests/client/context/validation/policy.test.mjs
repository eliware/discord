import validateContextPolicy from "../../../../src/client/context/validation/policy.mjs";

it("allows context keys outside the reserved set", () => {
  expect(() => validateContextPolicy({ app: true })).not.toThrow();
});

it("rejects reserved framework keys", () => {
  expect(() => validateContextPolicy({ msg: "app message" })).toThrow(
    "context cannot define reserved key: msg",
  );
});
