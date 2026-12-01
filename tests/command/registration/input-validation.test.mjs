import { jest } from "@jest/globals";
import validateRegistrationInput from "../../../src/command/registration/input-validation.mjs";

const log = { warn: jest.fn() };
const commandDefs = [{ name: "help" }];

afterEach(() => jest.clearAllMocks());

describe("validateRegistrationInput", () => {
  it("returns credentials and command definitions", () => {
    expect(
      validateRegistrationInput({ clientId: "cid", token: "token", commandDefs, log }),
    ).toEqual({
      clientId: "cid",
      token: "token",
      commandDefs,
    });
  });

  it("reports missing credentials or command definitions", () => {
    expect(validateRegistrationInput({ clientId: "cid", commandDefs, log })).toBeUndefined();
    expect(validateRegistrationInput({ token: "token", commandDefs, log })).toBeUndefined();
    expect(
      validateRegistrationInput({ clientId: "cid", token: "token", commandDefs: [], log }),
    ).toBeUndefined();
    expect(log.warn).toHaveBeenCalledTimes(3);
  });
});
