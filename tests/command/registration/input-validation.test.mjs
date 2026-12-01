import { jest } from "@jest/globals";
import validateRegistrationInput from "../../../src/command/registration/input-validation.mjs";
import { withSilentDefaultLog } from "../../../test-fixtures/test-support.mjs";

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

  it("uses the default logger when options are omitted", async () => {
    await withSilentDefaultLog(async () => {
      expect(validateRegistrationInput()).toBeUndefined();
    });
  });
});
