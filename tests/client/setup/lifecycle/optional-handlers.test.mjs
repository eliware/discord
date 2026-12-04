import { jest } from "@jest/globals";
import createOptionalHandlerRegistration from "../../../../src/client/setup/lifecycle/optional-handlers.mjs";

it("connects optional handler registration to lifecycle cleanup", () => {
  const register = jest.fn();
  const cleanup = jest.fn();
  const registrations = {};
  const registerOptionalHandlers = createOptionalHandlerRegistration({
    log: {},
    cleanup,
    registrations,
    register,
  });

  registerOptionalHandlers({});

  expect(register).toHaveBeenCalledWith(expect.objectContaining({ cleanup, registrations }));
});

it("uses the default registration when none is provided", () => {
  const registerOptionalHandlers = createOptionalHandlerRegistration({
    log: {},
    cleanup: jest.fn(),
    registrations: {},
  });

  expect(() => registerOptionalHandlers({})).not.toThrow();
});
