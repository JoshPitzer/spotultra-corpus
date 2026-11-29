import { readFileSync } from "node:fs";

export const releaseConfigFile = new URL("../../config.json", import.meta.url);

export const releaseSwitchesProblem = "release.switches needs lowercase words";

export function validReleaseSwitches(names) {
  return Array.isArray(names) && names.length > 0 && names.every((name) => typeof name === "string" && /^[a-z]+$/.test(name));
}

export function releaseSwitches() {
  const names = JSON.parse(readFileSync(releaseConfigFile, "utf8")).release?.switches;
  if (!validReleaseSwitches(names)) throw new Error(releaseSwitchesProblem);
  return names;
}
