import { jest } from "@jest/globals";

const setToken = jest.fn().mockReturnThis();
const REST = jest.fn(() => ({ setToken }));
jest.unstable_mockModule("@discordjs/rest", () => ({ REST }));
const createPurgeClient = (await import("../../../src/command/purge/client.mjs")).default;

it("creates a REST client with the Discord API version and token", () => {
  const client = createPurgeClient({ token: "token" });

  expect(REST).toHaveBeenCalledWith({ version: "10" });
  expect(setToken).toHaveBeenCalledWith("token");
  expect(client).toEqual({ setToken });
});
