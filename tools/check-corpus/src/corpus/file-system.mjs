import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { compareNatural } from "../order.mjs";

const absentCodes = new Set(["ENOENT", "ENOTDIR"]);

const typeOfEntry = (entry) => (entry.isDirectory() ? "directory" : entry.isFile() ? "file" : "other");

export function typeOf(target) {
  try {
    return typeOfEntry(lstatSync(target));
  } catch (error) {
    if (absentCodes.has(error.code)) return undefined;
    throw error;
  }
}

export function listDirectory(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .map((entry) => ({ name: entry.name, type: typeOfEntry(entry) }))
    .sort((left, right) => compareNatural(left.name, right.name));
}

export function readText(file) {
  return readFileSync(file, "utf8");
}
