import { jest } from "@jest/globals";
import createClientLocaleStore from "../../src/client/locale-store.mjs";
import publicLocaleApi from "../../src/locale/public-api.mjs";

const { clearLocales, locales } = publicLocaleApi;

describe("createClientLocaleStore", () => {
  afterEach(() => clearLocales());

  it("isolates locale data and cleanup for each client", () => {
    const first = createClientLocaleStore();
    const second = createClientLocaleStore();
    const log = { error: jest.fn(), warn: jest.fn() };

    first.setupLocales({
      localesDir: "/first",
      log,
      discoverFiles: () => ["en-US.json"],
      readFiles: () => [{ file: "en-US.json", content: '{"message":"First client"}' }],
    });
    second.setupLocales({
      localesDir: "/second",
      log,
      discoverFiles: () => ["en-US.json"],
      readFiles: () => [{ file: "en-US.json", content: '{"message":"Second client"}' }],
    });

    expect(first.msg("en-US", "message")).toBe("First client");
    expect(second.msg("en-US", "message")).toBe("Second client");
    expect(locales).toEqual({});

    first.clearLocales();
    expect(second.msg("en-US", "message")).toBe("Second client");
  });
});
