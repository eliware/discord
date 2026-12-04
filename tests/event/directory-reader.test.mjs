import { jest } from "@jest/globals";
import readEventDirectory from "../../src/event/directory-reader.mjs";

describe("readEventDirectory", () => {
  afterEach(() => jest.clearAllMocks());

  it("reads entries from the event folder", () => {
    const readdirSync = jest.fn(() => ["ready.mjs"]);
    expect(readEventDirectory({ eventsDir: "/events", fsLib: { readdirSync } })).toEqual([
      "ready.mjs",
    ]);
    expect(readdirSync).toHaveBeenCalledWith("/events");
  });

  it("uses filesystem defaults when options are omitted", () => {
    expect(() => readEventDirectory()).toThrow();
  });

  it("lets read failures reach the discovery coordinator", () => {
    const fsLib = {
      readdirSync: jest.fn(() => {
        throw new Error("read failed");
      }),
    };
    expect(() => readEventDirectory({ eventsDir: "/events", fsLib })).toThrow("read failed");
  });
});
