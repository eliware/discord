import { jest } from "@jest/globals";
import cleanupFailedStartup from "../../src/client/startup-cleanup.mjs";

describe("cleanupFailedStartup", () => {
  it("cleans up and rethrows the startup error", async () => {
    const cleanup = jest.fn();
    const error = new Error("startup failed");
    await expect(cleanupFailedStartup({ cleanup, error })).rejects.toBe(error);
    expect(cleanup).toHaveBeenCalledTimes(1);
  });
});
