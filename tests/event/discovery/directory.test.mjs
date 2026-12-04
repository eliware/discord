import { jest } from "@jest/globals";
import discoverEventDirectory from "../../../src/event/discovery/directory.mjs";

it("reads event entries through the directory reader", () => {
  const readDirectory = jest.fn(() => ["ready.mjs"]);

  expect(discoverEventDirectory({ eventsDir: "/events", readDirectory })).toEqual(["ready.mjs"]);
  expect(readDirectory).toHaveBeenCalledWith({ eventsDir: "/events", fsLib: undefined });
});

it("warns and returns no entries when a directory read fails", () => {
  const log = { warn: jest.fn() };
  const readDirectory = jest.fn(() => {
    throw new Error("read failed");
  });

  expect(discoverEventDirectory({ eventsDir: "/events", log, readDirectory })).toEqual([]);
  expect(log.warn).toHaveBeenCalledWith("Events directory missing or unreadable: /events");
});
