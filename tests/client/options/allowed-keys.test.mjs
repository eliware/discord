import intentMap from "../../../src/client/options/intent-map.mjs";
import partialMap from "../../../src/client/options/partial-map.mjs";
import allowedKeys from "../../../src/client/options/allowed-keys.mjs";

describe("client option allowed keys", () => {
  it("matches the configured intent and partial maps", () => {
    expect(allowedKeys.intents).toEqual(new Set(Object.keys(intentMap)));
    expect(allowedKeys.partials).toEqual(new Set(Object.keys(partialMap)));
  });
});
