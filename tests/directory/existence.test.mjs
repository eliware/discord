import directoryExists from "../../src/directory/existence.mjs";

it("checks whether the locale directory exists", () => {
  expect(directoryExists({ directory: "/locales", fsLib: { existsSync: () => true } })).toBe(true);
  expect(directoryExists({ directory: "/locales", fsLib: { existsSync: () => false } })).toBe(
    false,
  );
});

it("assumes the directory exists when no existence check is available", () => {
  expect(directoryExists({ directory: "/locales" })).toBe(true);
});

it("treats an existence check error as a missing directory", () => {
  expect(
    directoryExists({
      directory: "/locales",
      fsLib: {
        existsSync() {
          throw new Error("stat failed");
        },
      },
    }),
  ).toBe(false);
});
