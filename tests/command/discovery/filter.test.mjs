import filterCommandFiles from "../../../src/command/discovery/filter.mjs";

it("keeps command definition JSON files", () => {
  expect(filterCommandFiles(["help.json", "notes.txt", "handler.mjs"])).toEqual(["help.json"]);
});

it("returns no files when no entries are supplied", () => {
  expect(filterCommandFiles()).toEqual([]);
});
