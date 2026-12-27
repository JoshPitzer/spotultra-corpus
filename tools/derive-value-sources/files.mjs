import { diagnostic } from "./policy.mjs";
import { closeSync, existsSync, lstatSync, mkdirSync, openSync, readFileSync, readlinkSync, realpathSync, renameSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { releaseConfigFile } from "../upstream-refresh/lib/config/release.mjs";
import { CONFIG, CONFIG_FILE, JOB_CONFIG_FILE, LAYOUT, LAYOUT_FILE, MANIFEST_FILE, MODULE_DIRECTORY, PLANE_DIRECTORY, SCRIPT_FILE, SWAGGER_FILE, TEMPLATE_FILE, UPDATER_CONFIG_FILE, publishedRulesName } from "./settings.mjs";

export function fail(message, detail) {
  throw new Error(detail === undefined ? message : diagnostic(CONFIG.messages.failure_detail, message, JSON.stringify(detail)));
}

export function resolveReal(file) {
  const rest = [];
  const links = new Set();
  let current = path.resolve(file);
  while (!existsSync(current)) {
    if (lstatSync(current, { throwIfNoEntry: false })?.isSymbolicLink()) {
      if (links.has(current)) fail("path_symlink_cycle", file);
      links.add(current);
      current = path.resolve(path.dirname(current), readlinkSync(current));
      continue;
    }
    const parent = path.dirname(current);
    if (parent === current) break;
    rest.unshift(path.basename(current));
    current = parent;
  }
  return path.join(existsSync(current) ? realpathSync(current) : current, ...rest);
}

export function maintainedRoots(args) {
  const paths = LAYOUT.paths;
  const content = [paths.index, paths.authoring, paths.enumDirectory, paths.enumRegister, paths.itemDirectory, CONFIG.corpus_inputs.rulings];
  return [
    ...content.map((name) => path.join(args.corpus, name)), args.rulings, args.sources,
    MANIFEST_FILE, CONFIG_FILE, LAYOUT_FILE, SWAGGER_FILE, JOB_CONFIG_FILE, UPDATER_CONFIG_FILE, SCRIPT_FILE, TEMPLATE_FILE,
    fileURLToPath(releaseConfigFile), fileURLToPath(new URL("../upstream-refresh/lib/config/release.mjs", import.meta.url)),
    MODULE_DIRECTORY,
  ];
}

export function refuseOutInsideCorpus(args, corpus, rulesName = publishedRulesName(readJson(MANIFEST_FILE))) {
  const target = resolveReal(args.out);
  const planes = new Set([...Object.values(PLANE_DIRECTORY), ...corpus.planes]);
  const guarded = [
    ...maintainedRoots(args),
    ...[rulesName, ...planes].map((name) => path.join(args.corpus, name)),
  ].map(resolveReal);
  const within = (candidate, folder) => candidate === folder || candidate.startsWith(`${folder}${path.sep}`);
  const hit = guarded.find((folder) => within(target, folder));
  if (hit) fail("out_inside_corpus", { out: args.out, inside: hit });
}

function ensureDirectory(directory, created) {
  if (existsSync(directory)) return;
  ensureDirectory(path.dirname(directory), created);
  try {
    mkdirSync(directory);
    created.push(directory);
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
  }
}

export function verifyOutputPath(root, file) {
  const relative = path.relative(root, file);
  if (!relative || relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) fail("output_path_outside_corpus", file);
  const expected = path.join(resolveReal(root), relative);
  if (resolveReal(file) !== expected) fail("output_path_redirected", file);
}

export function writeAll(changes) {
  const directories = [];
  const staged = [];
  const renamed = [];
  try {
    for (const change of changes) {
      const directory = path.dirname(change.file);
      ensureDirectory(directory, directories);
      const temporary = path.join(directory, `.${path.basename(change.file)}.${process.pid}.tmp`);
      const descriptor = openSync(temporary, "wx");
      staged.push({ ...change, temporary });
      try {
        writeFileSync(descriptor, change.bytes);
      } finally {
        closeSync(descriptor);
      }
    }
    for (const change of staged) {
      renameSync(change.temporary, change.file);
      renamed.push(change);
    }
  } catch (error) {
    for (const change of renamed.reverse()) {
      if (change.before === undefined) rmSync(change.file, { force: true });
      else writeFileSync(change.file, change.before);
    }
    for (const { temporary } of staged) rmSync(temporary, { force: true });
    for (const directory of directories.reverse()) {
      try {
        rmdirSync(directory);
      } catch (cleanupError) {
        if (!["ENOENT", "ENOTEMPTY", "EEXIST"].includes(cleanupError.code)) throw cleanupError;
      }
    }
    throw error;
  }
}

export const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));
export const copy = (value) => (value === undefined ? undefined : structuredClone(value));
export const serialize = (value) => `${JSON.stringify(value, null, 2)}\n`;
