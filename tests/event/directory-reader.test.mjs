import { jest } from "@jest/globals";
import { withSilentDefaultLog } from "../../test-fixtures/test-support.mjs";
import readEventDirectory from "../../src/event/directory-reader.mjs";

describe("readEventDirectory", () => {
  const log = { warn: jest.fn() };

  afterEach(() => jest.clearAllMocks());

  it("reads entries from the event folder", () => {
    const readdirSync = jest.fn(() => ["ready.mjs"]);
    expect(readEventDirectory({ eventsDir: "/events", fsLib: { readdirSync } })).toEqual([
      "ready.mjs",
    ]);
    expect(readdirSync).toHaveBeenCalledWith("/events");
  });

  it("returns no entries and warns when the folder cannot be read", () => {
    const fsLib = {
      readdirSync: jest.fn(() => {
        throw new Error("read failed");
      }),
    };
    expect(readEventDirectory({ eventsDir: "/events", fsLib, log })).toEqual([]);
    expect(log.warn).toHaveBeenCalledWith("Events directory missing or unreadable: /events");
  });

  it("uses default options when none are supplied", async () => {
    await withSilentDefaultLog(async () => {
      expect(readEventDirectory()).toEqual([]);
    });
  });
});
