import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { existsSync, realpathSync } from "node:fs";
import path from "node:path";
import { ignoredPaths } from "../git.mjs";

const GIT_DIRECTORY = ".git";

function resolvedPath(file) {
  let existing = file;
  while (!existsSync(existing)) existing = path.dirname(existing);
  return path.join(realpathSync(existing), path.relative(existing, file));
}

function relativeInside(root, file) {
  const relative = path.relative(root, resolvedPath(file));
  if (relative === "" || relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) return null;
  return relative.split(path.sep).join("/");
}

export function guardWrites(root, files) {
  const realRoot = realpathSync(root);
  const relatives = files.map((file) => {
    const relative = relativeInside(realRoot, file);
    if (relative === null) throw new Error(fill(diagnostics.outsideRoot, { file, root }));
    if (relative.split("/").includes(GIT_DIRECTORY)) throw new Error(fill(diagnostics.gitDirectory, { file }));
    return relative;
  });
  const ignored = ignoredPaths(realRoot, relatives);
  if (ignored.length) throw new Error(fill(diagnostics.ignoredPath, { file: ignored[0], root }));
}
