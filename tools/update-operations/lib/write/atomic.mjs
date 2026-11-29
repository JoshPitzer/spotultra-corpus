import diagnostics from "../diagnostics.json" with { type: "json" };
import output from "../output.json" with { type: "json" };
import { existsSync, mkdirSync, readdirSync, renameSync, rmdirSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";

function stagedName(file) {
  const name = `.${path.basename(file)}${output.stagedSuffix}`;
  if (name !== path.basename(name) || !output.stagedSuffix) throw new Error(diagnostics.invalidStageName);
  return path.join(path.dirname(file), name);
}

function directoriesBetween(first, last) {
  const chain = [];
  for (let directory = last; directory !== path.dirname(first); directory = path.dirname(directory)) chain.unshift(directory);
  return chain;
}

function removeEmpty(directories) {
  for (const directory of [...directories].reverse()) {
    if (existsSync(directory) && !readdirSync(directory).length) rmdirSync(directory);
  }
}

function discard(staged) {
  for (const file of staged) if (existsSync(file)) unlinkSync(file);
}

function restore(done) {
  for (const change of [...done].reverse()) {
    if (change.previous === null) unlinkSync(change.file);
    else writeFileSync(change.file, change.previous);
  }
}

function stage(changes, created) {
  const staged = [];
  try {
    for (const change of changes.filter((entry) => entry.content !== null)) {
      const directory = path.dirname(change.file);
      const first = mkdirSync(directory, { recursive: true });
      if (first) created.push(...directoriesBetween(first, directory));
      const name = stagedName(change.file);
      writeFileSync(name, change.content, { flag: "wx" });
      staged.push(name);
    }
  } catch (error) {
    discard(staged);
    removeEmpty(created);
    throw error;
  }
  return staged;
}

export function writeAtomically(changes) {
  const created = [];
  const staged = stage(changes, created);
  const done = [];
  try {
    for (const change of changes) {
      if (change.content === null) unlinkSync(change.file);
      else renameSync(stagedName(change.file), change.file);
      done.push(change);
    }
  } catch (error) {
    restore(done);
    discard(staged);
    removeEmpty(created);
    throw error;
  }
}
