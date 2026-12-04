import readLocaleDefinition from "./reader.mjs";

/** Parse and validate locale file contents. */
const loadLocaleDefinitions = ({ files, log }) => {
  const definitions = [];
  for (const { file, content } of files) {
    const locale = readLocaleDefinition({ file, content, log });
    if (locale) definitions.push([file.replace(/\.json$/, ""), locale]);
  }
  return definitions;
};

export default loadLocaleDefinitions;
