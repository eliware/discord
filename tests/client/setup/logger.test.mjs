import { jest } from "@jest/globals";
import setupClientLogger from "../../../src/client/setup/logger.mjs";

it("creates a scoped logger from the supplied logger", () => {
  const child = {};
  const log = { child: jest.fn(() => child) };

  expect(setupClientLogger({ log, clientId: "app-id" })).toBe(child);
  expect(log.child).toHaveBeenCalledWith({ component: "discord", clientId: "app-id" });
});

it("uses the shared logger by default", () => {
  expect(setupClientLogger({ clientId: "app-id" })).toEqual(expect.any(Object));
});
