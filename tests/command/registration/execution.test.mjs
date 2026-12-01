import { jest } from "@jest/globals";
import executeCommandRegistration from "../../../src/command/registration/execution.mjs";
import { withSilentDefaultLog } from "../../../test-fixtures/test-support.mjs";

describe("executeCommandRegistration", () => {
  it("uses default dependencies when options are omitted", async () => {
    await withSilentDefaultLog(async () => {
      await expect(executeCommandRegistration()).resolves.toBe(false);
    });
  });

  it("loads existing commands, reconciles, and reports success", async () => {
    const commandDefs = [{ name: "help" }];
    const existingCommands = [{ name: "old" }];
    const request = { getExistingCommands: jest.fn().mockResolvedValue(existingCommands) };
    const requestFactory = jest.fn(() => request);
    const requestOptions = { clientId: "cid" };
    const reconcile = jest.fn();
    const log = { debug: jest.fn(), error: jest.fn() };

    await expect(
      executeCommandRegistration({ commandDefs, requestFactory, requestOptions, reconcile, log }),
    ).resolves.toBe(true);
    expect(requestFactory).toHaveBeenCalledWith(requestOptions);
    expect(reconcile).toHaveBeenCalledWith({ commandDefs, existingCommands, request });
    expect(log.debug).toHaveBeenCalledWith("Discord accepted 1 commands.");
  });

  it("reports request failures and returns false", async () => {
    const requestFactory = jest.fn(() => ({
      getExistingCommands: jest.fn().mockRejectedValue(new Error("network failed")),
    }));
    const log = { debug: jest.fn(), error: jest.fn() };

    await expect(
      executeCommandRegistration({ commandDefs: [], requestFactory, requestOptions: {}, log }),
    ).resolves.toBe(false);
    expect(log.error).toHaveBeenCalledWith("Discord command request failed:", "network failed");
  });
});
