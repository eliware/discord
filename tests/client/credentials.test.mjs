import resolveClientCredentials from "../../src/client/credentials.mjs";

describe("resolveClientCredentials", () => {
  it("uses supplied credentials", () => {
    expect(
      resolveClientCredentials(
        { clientId: "client-id", token: "token" },
        { DISCORD_CLIENT_ID: "environment-id", DISCORD_TOKEN: "environment-token" },
      ),
    ).toEqual({ clientId: "client-id", token: "token" });
  });

  it("uses environment credentials when options omit them", () => {
    expect(
      resolveClientCredentials(
        {},
        {
          DISCORD_CLIENT_ID: "environment-id",
          DISCORD_TOKEN: "environment-token",
        },
      ),
    ).toEqual({ clientId: "environment-id", token: "environment-token" });
  });

  it("uses the supplied environment when options are omitted", () => {
    expect(
      resolveClientCredentials(undefined, {
        DISCORD_CLIENT_ID: "environment-id",
        DISCORD_TOKEN: "environment-token",
      }),
    ).toEqual({ clientId: "environment-id", token: "environment-token" });
  });

  it("requires the client identifier before the token", () => {
    expect(() => resolveClientCredentials({}, {})).toThrow("DISCORD_CLIENT_ID is not set");
    expect(() => resolveClientCredentials({ clientId: "client-id" }, {})).toThrow(
      "DISCORD_TOKEN is not set",
    );
  });
});
