import { jest } from "@jest/globals";
import runFailureSafeCleanup from "../../src/shutdown/failure-safe-cleanup.mjs";

it("runs later cleanup tasks when an earlier task fails", async () => {
  const error = new Error("event cleanup failed");
  const cleanupEvents = jest.fn(() => {
    throw error;
  });
  const cleanupLocales = jest.fn();
  const cleanupClient = jest.fn();

  await expect(
    runFailureSafeCleanup({ cleanupEvents, cleanupLocales, cleanupClient }),
  ).rejects.toBe(error);
  expect(cleanupEvents).toHaveBeenCalledTimes(1);
  expect(cleanupLocales).toHaveBeenCalledTimes(1);
  expect(cleanupClient).toHaveBeenCalledTimes(1);
});
