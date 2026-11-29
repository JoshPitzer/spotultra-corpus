import { readJson } from "../files.mjs";
import { formats } from "./policy.mjs";

const sharedFile = new URL("../../../shared/swagger/config.json", import.meta.url);

export function sharedSwagger() {
  const { methods, pathSections, longRunning, discriminatorValue } = readJson(sharedFile);
  return { methods, pathSections, longRunning, discriminatorValue };
}

export function resolveSwagger(config) {
  const local = config?.formats?.[formats.swagger];
  if (!local || typeof local !== "object" || Array.isArray(local)) return config;
  return { ...config, formats: { ...config.formats, [formats.swagger]: sharedSwagger() } };
}
