import diagnostics from "./diagnostics.json" with { type: "json" };
import { fill } from "./template.mjs";
import { execFileSync, spawnSync } from "node:child_process";

function git(root, args) {
  try {
    return execFileSync("git", ["-C", root, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (error) {
    throw new Error(fill(diagnostics.gitFailed, { arguments: args.join(" "), root, reason: (error.stderr || error.message).toString().trim() }));
  }
}

function changedPaths(root) {
  const fields = git(root, ["status", "--porcelain", "-z", "--untracked-files=all"]).split("\0");
  const paths = [];
  let at = 0;
  while (at < fields.length) {
    const field = fields[at];
    at += 1;
    if (!field) continue;
    paths.push(field.slice(3));
    if (/[RC]/.test(field.slice(0, 2))) {
      paths.push(fields[at]);
      at += 1;
    }
  }
  return paths;
}

export function assertClean(root, allowed = []) {
  const changed = changedPaths(root).filter((file) => !allowed.some((prefix) => file.startsWith(`${prefix}/`)));
  if (changed.length) throw new Error(fill(diagnostics.dirtyTree, { count: changed.length, first: changed[0] }));
}

export function isCommit(root, commit) {
  return spawnSync("git", ["-C", root, "cat-file", "-e", `${commit}^{commit}`], { stdio: "ignore" }).status === 0;
}

export function filesAt(root, commit, relatives) {
  return git(root, ["ls-tree", "-r", "-z", "--name-only", commit, "--", ...relatives]).split("\0").filter(Boolean);
}

export function fileAt(root, commit, relative) {
  return git(root, ["show", "--end-of-options", `${commit}:${relative}`]);
}

export function ignoredPaths(root, relatives) {
  if (!relatives.length) return [];
  const result = spawnSync("git", ["-C", root, "check-ignore", "--stdin", "-z"], { input: relatives.map((relative) => `${relative}\0`).join(""), encoding: "utf8" });
  if (result.status !== 0 && result.status !== 1) throw new Error(fill(diagnostics.ignoreFailed, { root, reason: result.stderr.trim() }));
  return result.stdout.split("\0").filter(Boolean);
}
