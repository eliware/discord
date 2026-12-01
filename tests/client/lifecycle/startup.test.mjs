import { jest } from "@jest/globals";
import runClientStartup from "../../../src/client/lifecycle/startup.mjs";

describe("runClientStartup", () => {
  it("returns the startup result", async () => {
    const client = {};
    const cleanup = jest.fn();
    await expect(runClientStartup({ start: async () => client, cleanup })).resolves.toBe(client);
    expect(cleanup).not.toHaveBeenCalled();
  });

  it("cleans up and preserves startup failures", async () => {
    const error = new Error("startup failed");
    const cleanup = jest.fn();
    await expect(
      runClientStartup({
        start: async () => {
          throw error;
        },
        cleanup,
      }),
    ).rejects.toBe(error);
    expect(cleanup).toHaveBeenCalledTimes(1);
  });
});
