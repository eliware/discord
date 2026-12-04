import { jest } from "@jest/globals";
import loadLocaleDefinitions from "../../../src/locale/definition/loader.mjs";

describe("loadLocaleDefinitions", () => {
  it("collects valid definitions and continues after an invalid file", () => {
    const log = { error: jest.fn() };
    expect(
      loadLocaleDefinitions({
        files: [
          { file: "en-US.json", content: '{"hello":"Hello"}' },
          { file: "invalid.json", content: "{" },
          { file: "fr-FR.json", content: '{"hello":"Bonjour"}' },
        ],
        log,
      }),
    ).toEqual([
      ["en-US", { hello: "Hello" }],
      ["fr-FR", { hello: "Bonjour" }],
    ]);
    expect(log.error).toHaveBeenCalledTimes(1);
    expect(log.error).toHaveBeenCalledWith(
      "Failed to load or parse locale file invalid.json:",
      expect.any(SyntaxError),
    );
  });
});
