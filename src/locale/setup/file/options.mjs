const createLocaleSetupFileOptions = ({
  localesDir,
  fsLib,
  log,
  discoverFiles,
  readFiles,
  loadDefinitions,
}) => ({ localesDir, fsLib, log, discoverFiles, readFiles, loadDefinitions });

export default createLocaleSetupFileOptions;
