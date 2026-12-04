import { jest } from "@jest/globals";
import getShutdownPromise from "../../src/shutdown/promise.mjs";

it("returns the promise created for a client", () => {
  const client = {};
  const promise = Promise.resolve();
  const createPromise = jest.fn(() => promise);

  expect(getShutdownPromise(client, createPromise)).toBe(promise);
  expect(createPromise).toHaveBeenCalledWith();
});
