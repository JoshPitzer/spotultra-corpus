import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fail, maintainedRoots, refuseOutInsideCorpus, resolveReal, verifyOutputPath } from "./files.mjs";
import { LAYOUT, MODULE_DIRECTORY, PLANE_DIRECTORY } from "./settings.mjs";
import { authoringFile } from "./source-specs.mjs";

function* maintainedPaths(args, corpus) {
  yield* maintainedRoots(args);
  for (const entry of readdirSync(MODULE_DIRECTORY)) yield path.join(MODULE_DIRECTORY, entry);
  const layout = LAYOUT.paths;
  const records = [layout.contract, layout.valueDirectory, layout.identity, ...layout.cards.map((name) => `${name}.md`)];
  for (const key of corpus.operations.keys()) {
    for (const name of records) yield path.join(args.corpus, key, name);
  }
  for (const directory of corpus.enumDirectories) {
    for (const name of Object.values(layout.enumFiles)) yield path.join(args.corpus, layout.enumDirectory, directory, name);
  }
  for (const cited of new Set(corpus.specPaths.values())) {
    const file = authoringFile(args.sources, cited);
    if (file) yield file;
  }
}

function* ancestors(file) {
  for (let parent = path.dirname(file); parent !== file; parent = path.dirname(file)) {
    yield parent;
    file = parent;
  }
}

function fileIdentity(file) {
  const stat = statSync(file, { bigint: true, throwIfNoEntry: false });
  return stat?.isFile() ? `${stat.dev}:${stat.ino}` : undefined;
}

export function verifyPublicationPaths(args, corpus, rulesName) {
  const destinations = [path.join(args.corpus, rulesName), ...Array.from(corpus.live.values(), (op) => op.outputFile)];
  if (Object.values(PLANE_DIRECTORY).includes(rulesName)) fail("publication_path_overlap", { output: destinations[0], path: destinations[0] });
  const files = new Map();
  const parents = new Map();
  const identities = new Map();
  function conflict(candidate) {
    const exact = files.get(candidate) ?? parents.get(candidate);
    if (exact) return exact;
    for (const parent of ancestors(candidate)) {
      if (files.has(parent)) return files.get(parent);
    }
    return identities.size ? identities.get(fileIdentity(candidate)) : undefined;
  }
  if (args.out !== undefined) {
    refuseOutInsideCorpus(args, corpus, rulesName);
    destinations.push(args.out);
  }
  for (const file of destinations) {
    if (file !== args.out) verifyOutputPath(args.corpus, file);
    const actual = resolveReal(file);
    const other = conflict(actual);
    if (other && file === args.out) fail("out_inside_corpus", { out: file, inside: other });
    if (other) fail("publication_path_overlap", { output: other, path: file });
    files.set(actual, file);
    for (const parent of ancestors(actual)) parents.set(parent, file);
    const identity = fileIdentity(actual);
    if (identity) identities.set(identity, file);
  }
  for (const file of maintainedPaths(args, corpus)) {
    const output = conflict(resolveReal(file));
    if (output && output === args.out) fail("out_inside_corpus", { out: output, inside: file });
    if (output) fail("publication_path_overlap", { output, path: file });
  }
}
