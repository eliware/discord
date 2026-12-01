import { jest } from "@jest/globals";
import registerCommands from "../../src/command/registration.mjs";
import validateRegistrationInput from "../../src/command/registration/input-validation.mjs";
import { withSilentDefaultLog } from "../../test-fixtures/test-support.mjs";
import { withEnvironment } from "../../test-fixtures/environment.mjs";

const log = { debug: jest.fn(), error: jest.fn(), info: jest.fn(), warn: jest.fn() };
const get = jest.fn().mockResolvedValue([]);
const post = jest.fn().mockResolvedValue({});
const patch = jest.fn().mockResolvedValue({});
const requestFactory = jest.fn(() => ({
  getExistingCommands: get,
  createCommand: post,
  updateCommand: patch,
}));

afterEach(() => jest.clearAllMocks());

describe("registerCommands", () => {
  it("returns false when called without options or environment credentials", async () => {
    await withEnvironment({ DISCORD_CLIENT_ID: undefined, DISCORD_TOKEN: undefined }, async () => {
      await withSilentDefaultLog(async () => {
        await expect(registerCommands()).resolves.toBe(false);
        expect(validateRegistrationInput()).toBeUndefined();
      });
    });
  });

  it("creates new command definitions without replacing the global command list", async () => {
    const commandDefs = [{ name: "help", description: "Help" }];
    await expect(
      registerCommands({ commandDefs, clientId: "cid", token: "token", log, requestFactory }),
    ).resolves.toBe(true);
    expect(requestFactory).toHaveBeenCalledWith({
      clientId: "cid",
      token: "token",
      restClass: undefined,
      routes: undefined,
    });
    expect(get).toHaveBeenCalledTimes(1);
    expect(post).toHaveBeenCalledWith(commandDefs[0]);
    expect(patch).not.toHaveBeenCalled();
  });

  it("returns false when the REST request fails", async () => {
    requestFactory.mockReturnValueOnce({
      getExistingCommands: jest.fn().mockRejectedValue(new Error("network failed")),
      createCommand: jest.fn(),
      updateCommand: jest.fn(),
    });
    await expect(
      registerCommands({
        commandDefs: [{ name: "help", description: "Help" }],
        clientId: "cid",
        token: "token",
        log,
        requestFactory,
      }),
    ).resolves.toBe(false);
  });
});
