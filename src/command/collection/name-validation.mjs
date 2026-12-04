const validateDefinitionFilename = ({ file, definition, log }) => {
  const name = file.replace(/\.json$/, "");
  if (definition.name === name) return name;
  log.error(`Invalid command definition for ${file}: name must match file name`);
  return undefined;
};

export default validateDefinitionFilename;
