import validateDefinitionPolicy from "../../../src/command/validation/definition.mjs";

it("validates the complete command definition", () => {
  expect(validateDefinitionPolicy({ name: "help", description: "Help" })).toBeNull();
});

it("rejects invalid object, name, or description fields in order", () => {
  expect(validateDefinitionPolicy(null)).toBe("definition must be an object");
  expect(validateDefinitionPolicy({})).toBe("name must use 1-32 valid Discord command characters");
  expect(validateDefinitionPolicy({ name: "help" })).toBe("description must be 1-100 characters");
});
