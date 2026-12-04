import { jest } from "@jest/globals";
import createClientLocaleSetup from "../../../src/client/locale/setup.mjs";

it("passes the client locale store to locale setup", () => {
  const options = { localesDir: "/locales" };
  const locales = {};
  const clearLocalesFn = jest.fn();
  const msg = jest.fn();
  const setup = jest.fn();

  const setupLocales = createClientLocaleSetup({ locales, clearLocalesFn, msg, setup });
  setupLocales(options);

  expect(setup).toHaveBeenCalledWith({ localesDir: "/locales", locales, clearLocalesFn, msg });

  setupLocales();
  expect(setup).toHaveBeenLastCalledWith({ locales, clearLocalesFn, msg });
});
