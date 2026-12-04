import { jest } from "@jest/globals";
import discoverEventDirectory from "../../../src/event/discovery/directory.mjs";

it("reads event entries from the supplied filesystem", () => {
  const readdirSync = jest.fn(() => ["ready.mjs"]);

  expect(discoverEventDirectory({ eventsDir: "/events", fsLib: { readdirSync } })).toEqual([
    "ready.mjs",
  ]);
  expect(readdirSync).toHaveBeenCalledWith("/events");
});

it("warns and returns no entries when a directory read fails", () => {
  const log = { warn: jest.fn() };
  const readdirSync = jest.fn(() => {
    throw new Error("read failed");
  });

  expect(discoverEventDirectory({ eventsDir: "/events", log, fsLib: { readdirSync } })).toEqual([]);
  expect(log.warn).toHaveBeenCalledWith("Events directory missing or unreadable: /events");
});

it("uses filesystem defaults when none are supplied", () => {
  const log = { warn: jest.fn() };

  expect(discoverEventDirectory({ log })).toEqual([]);
  expect(log.warn).toHaveBeenCalledWith("Events directory missing or unreadable: undefined");
});
