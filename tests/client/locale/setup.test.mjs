import { jest } from "@jest/globals";
import setupClientLocales from "../../../src/client/locale/setup.mjs";

it("passes the client locale store to locale setup", () => {
  const options = { localesDir: "/locales" };
  const locales = {};
  const clearLocalesFn = jest.fn();
  const msg = jest.fn();
  const setup = jest.fn();

  setupClientLocales({ options, locales, clearLocalesFn, msg, setup });

  expect(setup).toHaveBeenCalledWith({ localesDir: "/locales", locales, clearLocalesFn, msg });
});
