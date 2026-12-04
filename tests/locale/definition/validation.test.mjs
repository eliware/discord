import validateLocale from "../../../src/locale/definition/validation.mjs";

describe("validateLocale", () => {
  it("accepts flat string maps", () => {
    expect(() => validateLocale({ hello: "Hello" })).not.toThrow();
  });

  it("rejects values outside the flat string map policy", () => {
    expect(() => validateLocale(null)).toThrow(TypeError);
    expect(() => validateLocale({ nested: { value: "no" } })).toThrow(TypeError);
    expect(() => validateLocale({ count: 1 })).toThrow(TypeError);
  });
});
