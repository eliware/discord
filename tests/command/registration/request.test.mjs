import { jest } from "@jest/globals";

const createCommandRequest = (await import("../../../src/command/registration/request.mjs"))
  .default;

it("uses the injected request-client factory", () => {
  const restClass = jest.fn();
  const routes = {};
  const requestClientFactory = jest.fn(() => ({
    rest: {},
    commandRoute: "/commands",
    applicationCommandRoute: () => "/commands/command-id",
  }));
  createCommandRequest({
    clientId: "app-id",
    token: "token",
    restClass,
    routes,
    requestClientFactory,
  });

  expect(requestClientFactory).toHaveBeenCalledWith({
    clientId: "app-id",
    token: "token",
    restClass,
    routes,
  });
});

it("uses the default request-client factory", () => {
  const request = createCommandRequest({ clientId: "app-id", token: "token" });
  expect(request).toEqual({
    getExistingCommands: expect.any(Function),
    createCommand: expect.any(Function),
    updateCommand: expect.any(Function),
  });
});
