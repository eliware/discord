import { jest } from "@jest/globals";

const readLocaleFile = (await import("../../../src/locale/file/reader.mjs")).default;

describe("readLocaleFile", () => {
  it("passes read options and returns the normalized result", () => {
    const fsLib = {};
    const readFile = jest.fn(() => "{}");
    expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales", fsLib, readFile })).toEqual(
      {
        file: "en-US.json",
        content: "{}",
      },
    );
    expect(readFile).toHaveBeenCalledWith({ file: "en-US.json", localesDir: "/locales", fsLib });
  });

  it("returns no result when the file reader has no content", () => {
    expect(
      readLocaleFile({
        file: "en-US.json",
        localesDir: "/locales",
        readFile: () => undefined,
      }),
    ).toBeUndefined();
  });
});
