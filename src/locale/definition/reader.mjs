import validateLocaleDefinition from "./validation.mjs";
import reportLocaleFileFailure from "../failure-reporting.mjs";

const readLocaleDefinition = ({ file, content, log }) => {
  try {
    const locale = JSON.parse(content);
    if (!validateLocaleDefinition(locale)) {
      throw new TypeError("locale must be a flat object containing only string values");
    }
    return locale;
  } catch (error) {
    reportLocaleFileFailure({ file, error, log });
    return undefined;
  }
};

export default readLocaleDefinition;
