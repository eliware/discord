import { jest } from "@jest/globals";

const discoverFiles = jest.fn(() => ({ files: [], localesDir: undefined }));
const readFiles = jest.fn(() => []);
const loadDefinitions = jest.fn(() => []);
jest.unstable_mockModule("../../../src/locale/discovery.mjs", () => ({ default: discoverFiles }));
jest.unstable_mockModule("../../../src/locale/load-files.mjs", () => ({ default: readFiles }));
jest.unstable_mockModule("../../../src/locale/definition-loader.mjs", () => ({
  default: loadDefinitions,
}));
const loadLocaleSetupFiles = (await import("../../../src/locale/setup/file-loader.mjs")).default;

afterEach(() => {
  discoverFiles.mockReset().mockReturnValue({ files: [], localesDir: undefined });
  readFiles.mockReset().mockReturnValue([]);
  loadDefinitions.mockReset().mockReturnValue([]);
});

it("discovers, reads, and loads locale definitions", () => {
  const log = { error: jest.fn() };
  const loaded = [["en-US", { hello: "Hello" }]];
  discoverFiles.mockReturnValue({ files: ["en-US.json"], localesDir: "/locales" });
  readFiles.mockReturnValue([{ file: "en-US.json", content: '{"hello":"Hello"}' }]);
  loadDefinitions.mockReturnValue(loaded);

  expect(loadLocaleSetupFiles({ localesDir: "/locales", fsLib: {}, log })).toBe(loaded);
  expect(discoverFiles).toHaveBeenCalledWith({ localesDir: "/locales", fsLib: {} });
  expect(readFiles).toHaveBeenCalledWith({
    files: ["en-US.json"],
    localesDir: "/locales",
    fsLib: {},
    log,
  });
  expect(loadDefinitions).toHaveBeenCalledWith({
    files: [{ file: "en-US.json", content: '{"hello":"Hello"}' }],
    log,
  });
});
it("passes the resolved directory to the reader", () => {
  discoverFiles.mockReturnValue({ files: [], localesDir: "/resolved-locales" });

  loadLocaleSetupFiles({});

  expect(discoverFiles).toHaveBeenCalledWith({ localesDir: undefined, fsLib: undefined });
  expect(readFiles).toHaveBeenCalledWith({
    files: [],
    localesDir: "/resolved-locales",
    fsLib: undefined,
    log: expect.any(Object),
  });
  expect(loadDefinitions).toHaveBeenCalledWith({ files: [], log: expect.any(Object) });
});
