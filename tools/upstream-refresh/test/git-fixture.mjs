import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import path from "node:path";
import { write } from "./helpers.mjs";

export function isolateGit(directory) {
  process.env.GIT_CONFIG_GLOBAL = write(directory, "gitconfig", "");
  process.env.GIT_CONFIG_NOSYSTEM = "1";
}

export function git(cwd, args) {
  return execFileSync("git", ["-c", "user.name=fixture", "-c", "user.email=fixture@example.invalid", "-c", "init.defaultBranch=main", ...args], { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

export function upstreamRepository(directory) {
  const work = path.join(directory, "work");
  git(directory, ["init", "-q", work]);
  write(work, "widgets/swagger.json", { swagger: "2.0", paths: { "/v1/widgets": { get: { operationId: "Widgets_List", responses: { 200: { description: "OK" } } } } } });
  write(work, "other/readme.md", "other\n");
  git(work, ["add", "-A"]);
  git(work, ["commit", "-q", "-m", "first"]);
  const first = git(work, ["rev-parse", "HEAD"]);
  git(work, ["tag", "v1"]);
  write(work, "gadgets/swagger.json", { swagger: "2.0", paths: { "/v1/gadgets": { get: { operationId: "Gadgets_List", responses: { 200: { description: "OK" } } } } } });
  git(work, ["add", "-A"]);
  git(work, ["commit", "-q", "-m", "second"]);
  const second = git(work, ["rev-parse", "HEAD"]);
  const bare = path.join(directory, "upstream.git");
  git(directory, ["clone", "-q", "--bare", work, bare]);
  return { bare, first, second };
}

export async function childServer(code) {
  const child = spawn(process.execPath, ["-e", code], { stdio: ["ignore", "pipe", "inherit"] });
  const [chunk] = await once(child.stdout, "data");
  return { port: Number(String(chunk).trim()), stop: () => child.kill() };
}
