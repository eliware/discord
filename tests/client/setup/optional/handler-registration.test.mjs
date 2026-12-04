import { jest } from "@jest/globals";
import registerClientOptionalHandlers from "../../../../src/client/setup/optional/handler-registration.mjs";

it("delegates optional handler setup with lifecycle state", () => {
  const register = jest.fn();
  const log = {};
  const cleanup = jest.fn();
  const registrations = [];

  registerClientOptionalHandlers({
    options: { signals: true },
    log,
    cleanup,
    registrations,
    register,
  });

  expect(register).toHaveBeenCalledWith({
    signals: true,
    signalOptions: {},
    processHandlers: false,
    processHandlerOptions: {},
    log,
    cleanup,
    registrations,
  });
});
