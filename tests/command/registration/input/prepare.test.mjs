import { jest } from "@jest/globals";
import prepareValidatedRegistrationInput from "../../../../src/command/registration/input/prepare.mjs";

const commandDefs = [{ name: "help", description: "Help" }];
const log = { warn: jest.fn() };

describe("prepareValidatedRegistrationInput", () => {
  it("validates assembled input and returns command data", () => {
    expect(
      prepareValidatedRegistrationInput({
        options: { clientId: "app-id", token: "app-token", commandDefs },
        log,
      }),
    ).toEqual({ clientId: "app-id", token: "app-token", commandDefs });
  });
});
