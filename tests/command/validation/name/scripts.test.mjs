import resolveCommandNameScript from "../../../../src/command/validation/name/scripts.mjs";

it("resolves Devanagari and Thai letters with matching marks", () => {
  expect(resolveCommandNameScript("न")).toBe("Deva");
  expect(resolveCommandNameScript("ा", "Deva")).toBe("Deva");
  expect(resolveCommandNameScript("ส")).toBe("Thai");
  expect(resolveCommandNameScript("่", "Thai")).toBe("Thai");
});

it("rejects marks without a matching preceding script", () => {
  expect(resolveCommandNameScript("ा")).toBeUndefined();
  expect(resolveCommandNameScript("ा", "Thai")).toBeUndefined();
  expect(resolveCommandNameScript("่", "Deva")).toBeUndefined();
  expect(resolveCommandNameScript("x")).toBeUndefined();
});
