import filterEventFiles from "./filter.mjs";

const resolveEventFiles = (files) =>
  filterEventFiles(files).map((file) => ({ file, eventName: file.replace(/\.mjs$/, "") }));

export default resolveEventFiles;
