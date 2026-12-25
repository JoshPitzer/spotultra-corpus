import { effectiveConfig } from "./config/effective.mjs";
import { messages, format } from "./config/text.mjs";
import path from "node:path";
import { compileLifecycle, compilePages, compileRelease } from "./config/compile.mjs";
import { effectiveDigests } from "./config/digest.mjs";
import { effectiveConfigurationProblems } from "./config/validate.mjs";
import { readJson } from "./files.mjs";
import { toolRoot } from "./locations.mjs";

export function loadConfig(file = path.join(toolRoot, "config.json")) {
  const config = effectiveConfig(readJson(file));
  const problems = effectiveConfigurationProblems(config);
  if (problems.length) throw new Error(format(messages.configuration.invalidConfig, file, problems.join("\n- ")));
  const release = compileRelease(config.release);
  try {
    return { ...config, release, pages: compilePages(config.pages), lifecycle: compileLifecycle(config.lifecycle, release), digests: effectiveDigests(config) };
  } catch (error) {
    throw new Error(format(messages.configuration.invalidPatternConfig, file, error.message));
  }
}

export function sourceById(config, id) {
  const source = config.sources.find((candidate) => candidate.id === id);
  if (!source) throw new Error(format(messages.configuration.unknownSource, id, [...config.sources, config.pages].map((candidate) => candidate.id).join(", ")));
  return source;
}
