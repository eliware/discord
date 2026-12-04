import { jest } from "@jest/globals";
import reportLocaleFileFailure from "../../src/locale/report-failure.mjs";

it("reports the file and its error", () => {
  const error = new Error("parse failed");
  const log = { error: jest.fn() };

  reportLocaleFileFailure({ file: "en-US.json", error, log });

  expect(log.error).toHaveBeenCalledWith("Failed to load or parse locale file en-US.json:", error);
});
