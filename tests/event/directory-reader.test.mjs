import { jest } from "@jest/globals";
import readEventDirectory from "../../src/event/directory-reader.mjs";

describe("readEventDirectory", () => {
  it("reads entries from the event folder", () => {
    const readdirSync = jest.fn(() => ["ready.mjs"]);
    expect(readEventDirectory({ eventsDir: "/events", fsLib: { readdirSync } })).toEqual([
      "ready.mjs",
    ]);
    expect(readdirSync).toHaveBeenCalledWith("/events");
  });

  it("uses the default reader when no options are supplied", () => {
    expect(() => readEventDirectory()).toThrow();
  });
});
