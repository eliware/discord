import { jest } from "@jest/globals";
import createRegistrationInput from "../../../src/command/registration/input.mjs";
import createValidatedRegistrationInput from "../../../src/command/registration/validated-input.mjs";

it("resolves and validates registration credentials", () => {
  expect(
    createValidatedRegistrationInput(
      createRegistrationInput(
        {
          clientId: "app-id",
          token: "test-token",
          commandDefs: [{ name: "help" }],
        },
        { warn: jest.fn() },
      ),
    ),
  ).toEqual({ clientId: "app-id", token: "test-token", commandDefs: [{ name: "help" }] });
});
