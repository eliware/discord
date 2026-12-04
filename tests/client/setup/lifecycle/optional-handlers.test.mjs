import { jest } from "@jest/globals";
import registerClientOptionalHandlers from "../../../../src/client/setup/lifecycle/optional-handlers.mjs";

it("registers optional handlers with the lifecycle state", () => {
  const registerHandlers = jest.fn();
  const cleanup = jest.fn();
  const registrations = {};
  const log = {};
  const options = { signals: true };

  registerClientOptionalHandlers({
    options,
    log,
    cleanup,
    registrations,
    register: registerHandlers,
  });

  expect(registerHandlers).toHaveBeenCalledWith({
    signals: true,
    signalOptions: {},
    processHandlers: false,
    processHandlerOptions: {},
    log,
    cleanup,
    registrations,
  });
});
