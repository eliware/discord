import { jest } from "@jest/globals";

const createCommandRequest = (await import("../../../src/command/registration/request.mjs"))
  .default;

it("sends get, create, and update command requests through the client", async () => {
  const get = jest.fn().mockResolvedValue([]);
  const post = jest.fn().mockResolvedValue({});
  const patch = jest.fn().mockResolvedValue({});
  const requestClientFactory = jest.fn(() => ({
    rest: { get, post, patch },
    commandRoute: "/commands",
    applicationCommandRoute: () => "/commands/command-id",
  }));
  const request = createCommandRequest({
    clientId: "app-id",
    token: "token",
    requestClientFactory,
  });
  const definition = { name: "hello" };

  await request.getExistingCommands();
  await request.createCommand(definition);
  await request.updateCommand("command-id", definition);

  expect(requestClientFactory).toHaveBeenCalledWith({ clientId: "app-id", token: "token" });
  expect(get).toHaveBeenCalledWith("/commands");
  expect(post).toHaveBeenCalledWith("/commands", { body: definition });
  expect(patch).toHaveBeenCalledWith("/commands/command-id", { body: definition });
});

it("uses the default request client factory with injected REST dependencies", () => {
  const rest = { get: jest.fn(), post: jest.fn(), patch: jest.fn() };
  const setToken = jest.fn().mockReturnValue(rest);
  const restClass = jest.fn(() => ({ setToken }));
  const routes = {
    applicationCommands: jest.fn(() => "/commands"),
    applicationCommand: jest.fn(() => "/commands/command-id"),
  };

  const request = createCommandRequest({
    clientId: "app-id",
    token: "secret",
    restClass,
    routes,
  });

  expect(request.getExistingCommands).toEqual(expect.any(Function));
  expect(request.createCommand).toEqual(expect.any(Function));
  expect(request.updateCommand).toEqual(expect.any(Function));
  expect(setToken).toHaveBeenCalledWith("secret");
});
