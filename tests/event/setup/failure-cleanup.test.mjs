import { jest } from "@jest/globals";
import cleanupAfterSetupFailure from "../../../src/event/setup/failure-cleanup.mjs";

it("logs cleanup errors and rethrows the setup error", () => {
  const error = new Error("setup failed");
  const cleanupError = new Error("cleanup failed");
  const cleanup = () => {
    throw cleanupError;
  };
  const log = { error: jest.fn() };

  expect(() => cleanupAfterSetupFailure({ error, cleanup, log })).toThrow(error);
  expect(log.error).toHaveBeenCalledWith("Failed to clean up event listeners:", cleanupError);
});
