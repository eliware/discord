import { jest } from "@jest/globals";
import createValidatedRegistrationInput from "../../../src/command/registration/validated-input.mjs";

it("resolves and validates registration credentials", () => {
  expect(
    createValidatedRegistrationInput({
      clientId: "app-id",
      token: "test-token",
      commandDefs: [{ name: "help" }],
      log: { warn: jest.fn() },
    }),
  ).toEqual({ clientId: "app-id", token: "test-token", commandDefs: [{ name: "help" }] });
});
