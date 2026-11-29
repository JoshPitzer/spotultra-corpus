import output from "./output.json" with { type: "json" };
import diagnostics from "./diagnostics.json" with { type: "json" };
import { fill } from "./template.mjs";
import { existsSync, readFileSync } from "node:fs";

export function readText(file) {
  try {
    return readFileSync(file, "utf8");
  } catch (error) {
    throw new Error(fill(diagnostics.readFile, { file, reason: error.code ?? error.message }));
  }
}

export function readJson(file) {
  const text = readText(file);
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(fill(diagnostics.invalidJson, { file, reason: error.message }));
  }
}

export function readIfExists(file) {
  return existsSync(file) ? readJson(file) : null;
}

export function serializeJson(value) {
  return `${JSON.stringify(value, null, output.indent)}\n`;
}
