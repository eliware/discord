import { jest } from "@jest/globals";
import setupOptionalHandlers from "../../../../src/client/setup/optional/handlers.mjs";

it("passes optional handler settings to registration", () => {
  const register = jest.fn();
  const options = {
    signals: true,
    signalOptions: { processObj: {} },
    processHandlers: true,
    processHandlerOptions: { processObj: {} },
  };
  const log = {};
  const cleanup = jest.fn();
  const registrations = {};

  setupOptionalHandlers({ options, log, cleanup, registrations, register });

  expect(register).toHaveBeenCalledWith({
    ...options,
    log,
    cleanup,
    registrations,
  });
});
