import { execFileSync } from "node:child_process";
import { fill } from "../../../shared/template.mjs";
import { loadConfig } from "../config.mjs";

export function assertClean(root, config = loadConfig()) {
  const changed = execFileSync("git", ["-C", root, "status", "--porcelain", "--untracked-files=all"], { encoding: "utf8" })
    .split("\n")
    .filter(Boolean);
  if (changed.length) throw new Error(fill(config.messages.dirty, { count: changed.length, first: changed[0].slice(3) }));
}
