import { messages, format } from "../config/text.mjs";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { matchingFiles } from "../glob.mjs";
import { byCodeUnit } from "../order.mjs";

function versionedFiles(source, version) {
  return source.files.list.map((file) => file.replace("{version}", version));
}

export function pinnedFiles(source, directory) {
  return source.files.glob ? matchingFiles(directory, source.files.glob) : versionedFiles(source, source.files.version);
}

export function globbedFiles(source, directory) {
  const files = matchingFiles(directory, source.files.glob);
  if (!files.length) throw new Error(format(messages.source_files.missingGlob, source.id, source.files.glob, directory));
  return files;
}

export function availableVersions(source, directory) {
  const roots = versionedFiles(source, "{version}").map((file) => path.join(directory, file.split("/{version}/")[0]));
  const versions = roots.flatMap((root) => (existsSync(root) ? readdirSync(root) : []));
  return [...new Set(versions)].filter((version) => version > source.files.version).sort(byCodeUnit);
}

export function swaggerFiles(source, directory) {
  if (source.files.glob) return { pinned: globbedFiles(source, directory), latest: [], latestVersion: null };
  const newer = availableVersions(source, directory);
  const latestVersion = newer.length ? newer[newer.length - 1] : null;
  const latest = latestVersion ? versionedFiles(source, latestVersion).filter((file) => existsSync(path.join(directory, file))) : [];
  return { pinned: pinnedFiles(source, directory), latest, latestVersion };
}
