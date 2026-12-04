import { jest } from "@jest/globals";
import readLocaleDefinition from "../../../src/locale/definition/reader.mjs";

describe("readLocaleDefinition", () => {
  const log = { error: jest.fn() };

  afterEach(() => jest.clearAllMocks());

  it("parses a valid locale map", () => {
    expect(readLocaleDefinition({ file: "en-US.json", content: '{"hello":"Hello"}', log })).toEqual(
      {
        hello: "Hello",
      },
    );
  });

  it("reports invalid JSON syntax", () => {
    const file = "syntax.json";
    expect(readLocaleDefinition({ file, content: "{", log })).toBeUndefined();
    expect(log.error).toHaveBeenCalledWith(
      `Failed to load or parse locale file ${file}:`,
      expect.any(SyntaxError),
    );
  });
});
