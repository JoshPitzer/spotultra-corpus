import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { commitAll, write } from "./fixture.mjs";

export function createCorpus(root) {
  execFileSync("git", ["init", "-q", root]);
  write(root, "index.json", { generated_at: "2026-01-01T00:00:00Z", count: 0, ids: { fabric: {} } });
  write(root, "routing-index.json", { document: "routing-index", entries: [] });
  write(root, "enum/index-enum.md", "# The enum register\n\n| id | Name | Type | Closed | Values | plane/ids | Members | Status |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n");
  write(root, ".gitignore", "tools/sources/live-tests/\n");
  mkdirSync(path.join(root, "tools/sources/authoring"), { recursive: true });
  write(root, "tools/sources/authoring/.keep", "");
  return commitAll(root);
}

export function request(root, name, value) {
  write(root, name, value);
  return path.join(root, name);
}
