import importEventModule from "../../../src/event/discovery/import.mjs";

it("imports a module from a file path", async () => {
  const imported = await importEventModule("data:text/javascript,export default 1");
  expect(imported.default).toBe(1);
});
