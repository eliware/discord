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

  it("splits at the length limit when no boundary exists", () => {
    expect(splitMsg("abcdef", 3)).toEqual(["abc", "def"]);
  });
});
