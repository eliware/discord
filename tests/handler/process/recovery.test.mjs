import recoverProcessRegistration from "../../../src/handler/process/recovery.mjs";

it("keeps a usable partial process registration for cleanup", () => {
  const registration = { removeHandlers() {} };
  const registrations = {};
  recoverProcessRegistration({ error: { registration }, registrations });
  expect(registrations.processHandlerRegistration).toBe(registration);
});

it("ignores errors without a usable cleanup registration", () => {
  const registrations = {};
  recoverProcessRegistration({ error: { registration: {} }, registrations });
  expect(registrations.processHandlerRegistration).toBeUndefined();
});
