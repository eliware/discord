const isValidCommandNamePolicy = (name) =>
  typeof name === "string" && Array.from(name).length >= 1 && Array.from(name).length <= 32;

export default isValidCommandNamePolicy;
