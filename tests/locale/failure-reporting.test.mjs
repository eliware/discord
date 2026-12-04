import { jest } from "@jest/globals";
import withLocaleFileFailureReporting from "../../src/locale/failure-reporting.mjs";

it("returns no result and reports when a reader throws", () => {
  const error = new Error("read failed");
  const log = { error: jest.fn() };

  const result = withLocaleFileFailureReporting({
    file: "en-US.json",
    log,
    read: () => {
      throw error;
    },
  });

  expect(result).toBeUndefined();
  expect(log.error).toHaveBeenCalledWith("Failed to load or parse locale file en-US.json:", error);
});
