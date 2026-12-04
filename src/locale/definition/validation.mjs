import isPlainObject from "../../object-validation.mjs";

/** Validate a locale payload as a flat string map. */
const validateLocale = (value) => {
  if (
    !isPlainObject(value) ||
    !Object.values(value).every((message) => typeof message === "string")
  ) {
    throw new TypeError("locale must be a flat object containing only string values");
  }
};

export default validateLocale;
