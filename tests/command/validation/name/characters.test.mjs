import hasValidCommandNameCharacters from "../../../../src/command/validation/name/characters.mjs";

it.each(["Θήτα", "θήτα", "café", "।", "฿", "ा", "क่", "ส्"])(
  "rejects invalid Discord command characters %#",
  (name) => {
    expect(hasValidCommandNameCharacters(name)).toBe(false);
  },
);
