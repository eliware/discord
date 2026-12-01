import { jest } from "@jest/globals";
import createDefaultEventErrorHandler from "../../../src/event/default/error-handler.mjs";

it("logs event handler errors", () => {
  const log = { error: jest.fn() };
  const error = new Error("handler failed");
  createDefaultEventErrorHandler(log)(error, "ready");
  expect(log.error).toHaveBeenCalledWith("Event handler failed for ready:", error);
});
