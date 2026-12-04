import resolveEventFiles from "../../../src/event/discovery/files.mjs";

it("filters event modules and derives event names", () => {
  expect(resolveEventFiles(["ready.mjs", "notes.txt", "guildCreate.mjs"])).toEqual([
    { file: "ready.mjs", eventName: "ready" },
    { file: "guildCreate.mjs", eventName: "guildCreate" },
  ]);
});

it("returns no event files when the directory has no modules", () => {
  expect(resolveEventFiles(["notes.txt"])).toEqual([]);
});
