import localeFileSystem from "../../src/locale/file-system.mjs";

it("provides synchronous file and directory readers", () => {
  expect(localeFileSystem.readFileSync).toEqual(expect.any(Function));
  expect(localeFileSystem.readdirSync).toEqual(expect.any(Function));
});
