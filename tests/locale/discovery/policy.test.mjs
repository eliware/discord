import { jest } from "@jest/globals";
import discoverLocaleFilesByPolicy from "../../../src/locale/discovery/policy.mjs";

it("uses the default locale directory", () => {
  const readDirectory = jest.fn(() => ["en-US.json"]);

  expect(discoverLocaleFilesByPolicy({ readDirectory })).toEqual({
    files: ["en-US.json"],
    localesDir: expect.any(String),
  });
  expect(readDirectory).toHaveBeenCalledWith({
    localesDir: expect.any(String),
    fsLib: undefined,
  });
});
