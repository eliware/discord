import splitMsg from "../../src/message/split.mjs";

describe("splitMsg", () => {
  it("checks message and limit types", () => {
    expect(() => splitMsg(null)).toThrow(TypeError);
    expect(() => splitMsg("hello", 0)).toThrow(RangeError);
    expect(() => splitMsg("hello", Number.NaN)).toThrow(RangeError);
    expect(() => splitMsg("hello", Infinity)).toThrow(RangeError);
    expect(() => splitMsg("hello", 2.5)).toThrow("maxLength must be a positive integer.");
  });

  it("returns empty or unchanged text when it fits", () => {
    expect(splitMsg("  ")).toEqual([]);
    expect(splitMsg(" hello ", 10)).toEqual(["hello"]);
  });

  it.each([
    ["abcdef", ["abc", "def"]],
    [".abcde", [".ab", "cde"]],
  ])("splits at the length limit without an empty chunk for %s", (message, chunks) => {
    expect(splitMsg(message, 3)).toEqual(chunks);
  });

  it("prefers line breaks, then periods, when it selects a split point", () => {
    expect(splitMsg("aa\nbb", 4)).toEqual(["aa", "bb"]);
    expect(splitMsg("aa.bb", 4)).toEqual(["aa.", "bb"]);
  });
});
