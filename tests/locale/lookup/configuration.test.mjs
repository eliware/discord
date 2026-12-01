import { log } from "@eliware/common/log";
import configureLocaleLookup from "../../../src/locale/lookup/configuration.mjs";

describe("configureLocaleLookup", () => {
  it("supplies default fallback text and logger", () => {
    expect(configureLocaleLookup("en-US", "hello")).toEqual({
      locale: "en-US",
      key: "hello",
      defaultValue: "An important error occurred.",
      log,
    });
  });

  it("keeps supplied fallback text and logger", () => {
    const customLog = {};
    expect(configureLocaleLookup("fr-FR", "hello", "fallback", customLog)).toEqual({
      locale: "fr-FR",
      key: "hello",
      defaultValue: "fallback",
      log: customLog,
    });
  });
});
