import { jest } from "@jest/globals";

const createCommandRequest = (await import("../../../src/command/registration/request.mjs"))
  .default;

it("uses the injected request-client factory", () => {
  const requestClientFactory = jest.fn(() => ({
    rest: {},
    commandRoute: "/commands",
    applicationCommandRoute: () => "/commands/command-id",
  }));
  createCommandRequest({
    clientId: "app-id",
    token: "token",
    requestClientFactory,
  });

  expect(requestClientFactory).toHaveBeenCalledWith({ clientId: "app-id", token: "token" });
});

it("uses the default request client factory with injected REST dependencies", () => {
  const rest = { get: jest.fn(), post: jest.fn(), patch: jest.fn() };
  const setToken = jest.fn().mockReturnValue(rest);
  const restClass = jest.fn(() => ({ setToken }));
  const routes = {
    applicationCommands: jest.fn(() => "/commands"),
    applicationCommand: jest.fn(() => "/commands/command-id"),
  };

  createCommandRequest({
    clientId: "app-id",
    token: "secret",
    restClass,
    routes,
  });

  expect(setToken).toHaveBeenCalledWith("secret");
});
