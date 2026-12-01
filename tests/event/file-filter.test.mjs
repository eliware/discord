import filterEventFiles from "../../src/event/file-filter.mjs";

describe("filterEventFiles", () => {
  it("keeps JavaScript module files", () => {
    expect(filterEventFiles(["ready.mjs", "notes.txt", "event.js"])).toEqual(["ready.mjs"]);
  });

  it("returns an empty list when no files are supplied", () => {
    expect(filterEventFiles()).toEqual([]);
  });
});
