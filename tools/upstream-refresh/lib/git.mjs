import { argumentRules, transport } from "./config/policy.mjs";
import { messages, format } from "./config/text.mjs";
import { execFileSync } from "node:child_process";

const REF = new RegExp(argumentRules.ref);

export function refProblem(ref) {
  if (typeof ref !== "string" || !REF.test(ref)) return messages.git.refStart;
  if (argumentRules.invalidRefParts.some((part) => ref.includes(part)) || argumentRules.invalidRefEnd.some((ending) => ref.endsWith(ending))) return messages.git.refName;
  return null;
}

export function runGit(args, { cwd, timeoutMs, offline = false } = {}) {
  const env = { ...process.env, ...transport.environment, ...(offline ? transport.offlineEnvironment : {}) };
  try {
    return execFileSync("git", args, { cwd, env, encoding: "utf8", timeout: timeoutMs, maxBuffer: transport.gitMaxBuffer, stdio: ["ignore", "pipe", "pipe"] });
  } catch (error) {
    if (error.code === "ETIMEDOUT") throw new Error(format(messages.git.timeout, args.join(" "), timeoutMs));
    throw new Error(format(messages.git.failed, args.join(" "), (error.stderr || error.message).toString().trim()));
  }
}

export function gitValue(args, options) {
  return runGit(args, options).trim();
}
