import { messages, format } from "./config/text.mjs";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { canonicalJson } from "./json.mjs";

export { matchingFiles } from "./glob.mjs";

export function readText(file) {
  if (!existsSync(file)) throw new Error(format(messages.files.missingFile, file));
  return readFileSync(file, "utf8");
}

export function readJson(file) {
  const text = readText(file);
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(format(messages.files.invalidJson, file, error.message));
  }
}

export function writeText(file, text) {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, text);
}

export function writeJson(file, value) {
  writeText(file, canonicalJson(value));
}
