import validateClientSetupContext from "../../../../src/client/setup/configuration/context.mjs";

it("validates application context for client setup", () => {
  expect(() => validateClientSetupContext({ app: true })).not.toThrow();
  expect(() => validateClientSetupContext({ client: {} })).toThrow(
    "context cannot define reserved key: client",
  );
});
