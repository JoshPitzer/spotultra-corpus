import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson } from "../update-operations/lib/files.mjs";
import { say, settings } from "./config.mjs";

const { corpus } = loadConfig();
const { rules_file: publishedRules } = readJson(fileURLToPath(new URL("../derive-value-sources.manifest.json", import.meta.url))).vocabularies;
const release = new RegExp(settings.version.source, settings.version.flags);

function identityProblems({ name, version }) {
  return [
    ...(name === settings.name ? [] : [say("nameWrong", { found: name, expected: settings.name })]),
    ...(release.test(version) ? [] : [say("versionInvalid", { version })]),
  ];
}

function contentProblems(root, files) {
  const covers = (entry, wanted) => wanted === entry || wanted.startsWith(entry + settings.separator);
  const planes = Object.keys(readJson(path.join(root, corpus.index)).ids);
  const needed = [...settings.content.map((name) => corpus[name]), ...publishedRules, ...settings.also, ...planes];
  return [
    ...needed.filter((wanted) => !files.some((entry) => covers(entry, wanted))).map((missing) => say("contentMissing", { path: missing })),
    ...files.filter((entry) => !needed.includes(entry)).map((unknown) => say("contentUnknown", { path: unknown })),
    ...files.filter((entry) => !existsSync(path.join(root, entry))).map((absent) => say("contentAbsent", { path: absent })),
  ];
}

export function check(root = repositoryRoot) {
  const manifest = readJson(path.join(root, settings.manifest));
  return {
    name: manifest.name,
    version: manifest.version,
    problems: [
      ...identityProblems(manifest),
      ...settings.independent.filter((field) => manifest[field] !== undefined).map((field) => say("dependent", { field })),
      ...contentProblems(root, manifest.files),
    ],
  };
}
