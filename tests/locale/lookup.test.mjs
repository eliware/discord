import createLocaleLookup from "../../src/locale/lookup.mjs";

it("delegates locale lookup creation", () => {
  const lookup = createLocaleLookup({ "en-US": { hello: "Hello" } });

  expect(lookup("en-US", "hello")).toBe("Hello");
});
