import { jest } from "@jest/globals";

const defaultRoutes = {
  applicationCommands: jest.fn(() => "/default-commands"),
  applicationCommand: jest.fn(() => "/default-command"),
};
const defaultRest = jest.fn(() => ({ setToken: jest.fn().mockReturnThis() }));
jest.unstable_mockModule("@discordjs/rest", () => ({ REST: defaultRest }));
jest.unstable_mockModule("discord.js", () => ({ Routes: defaultRoutes }));
const createCommandRequestClient = (
  await import("../../../../src/command/registration/request/client.mjs")
).default;

it("creates a REST client and command routes from injected dependencies", () => {
  const rest = { get: jest.fn(), post: jest.fn(), patch: jest.fn() };
  const setToken = jest.fn().mockReturnValue(rest);
  const restClass = jest.fn(() => ({ setToken }));
  const routes = {
    applicationCommands: jest.fn(() => "/commands"),
    applicationCommand: jest.fn(() => "/commands/command-id"),
  };

  expect(
    createCommandRequestClient({ clientId: "app-id", token: "secret", restClass, routes }),
  ).toEqual({
    rest,
    commandRoute: "/commands",
    applicationCommandRoute: expect.any(Function),
  });
  expect(restClass).toHaveBeenCalledWith({ version: "10" });
  expect(setToken).toHaveBeenCalledWith("secret");
  expect(routes.applicationCommands).toHaveBeenCalledWith("app-id");
  expect(routes.applicationCommand("app-id", "command-id")).toBe("/commands/command-id");
});

it("uses the default REST client and routes", () => {
  const requestClient = createCommandRequestClient({ clientId: "app-id", token: "secret" });

  expect(defaultRest).toHaveBeenCalledWith({ version: "10" });
  expect(defaultRoutes.applicationCommands).toHaveBeenCalledWith("app-id");
  expect(requestClient.commandRoute).toBe("/default-commands");
  expect(requestClient.applicationCommandRoute("command-id")).toBe("/default-command");
});
