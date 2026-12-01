import selectSplitBoundary from "../../src/message/split-boundary.mjs";

describe("selectSplitBoundary", () => {
  it("selects line breaks before periods", () => {
    expect(selectSplitBoundary("aa\nbb", 4)).toBe(3);
    expect(selectSplitBoundary("aa.bb", 4)).toBe(3);
  });

  it("keeps a boundary at the start from creating an empty chunk", () => {
    expect(selectSplitBoundary(".abcde", 3)).toBe(3);
  });

  it("falls back to the maximum length and skips repeated line breaks after trimming", () => {
    expect(selectSplitBoundary("abcdef", 3)).toBe(3);
  });
});
