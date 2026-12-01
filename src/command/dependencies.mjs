import { existsSync, readFileSync, readdirSync } from "fs";

const createCommandDependencies = ({ fsLib, importFn } = {}) => ({
  fsLib: fsLib === undefined ? { readdirSync, readFileSync, existsSync } : fsLib,
  importFn: importFn === undefined ? (url) => import(url) : importFn,
});

export default createCommandDependencies;
