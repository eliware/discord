import { jest } from "@jest/globals";
import resolvePurgeRoute from "../../../src/command/purge/route.mjs";

it("selects the global command route", () => {
  const routes = { applicationCommands: jest.fn(() => "/commands") };
  expect(resolvePurgeRoute({ clientId: "app-id", routes })).toBe("/commands");
  expect(routes.applicationCommands).toHaveBeenCalledWith("app-id");
});

it("selects a guild command route", () => {
  const routes = { applicationGuildCommands: jest.fn(() => "/guild-commands") };
  expect(resolvePurgeRoute({ clientId: "app-id", guildId: "guild-id", routes })).toBe(
    "/guild-commands",
  );
  expect(routes.applicationGuildCommands).toHaveBeenCalledWith("app-id", "guild-id");
});

it("uses the default Discord route definitions", () => {
  expect(resolvePurgeRoute({ clientId: "app-id" })).toEqual(expect.any(String));
});
