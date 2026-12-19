import path from "node:path";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readText } from "../update-operations/lib/files.mjs";

const { corpus } = loadConfig();
const reserved = new Set(["constructor", "prototype", "__proto__"]);
const implicit = new Set(["null", "true", "false", "yes", "no", "on", "off", "y", "n"]);
const safeKey = key => !reserved.has(key) && !implicit.has(key);
const operation = /^  (workspace|personal): ([a-z-]+\/[1-9][0-9]*)$/u;
const input = /^    ([a-z][a-z0-9_]*): ((?:path|query|header|body):\$?[A-Za-z_][A-Za-z0-9_.-]*)$/u;

// Only the exchange file's ordered block mappings are permitted. No general YAML coercion.
export function parseOperations(text) {
  const lines = text.split("\n");
  if (lines.at(-1) === "") lines.pop();
  const roles = {};
  const ids = new Set();
  let i = 0;
  function invalid() {
    throw new Error("Invalid CLI operation mapping at line " + (i + 1));
  }
  function readId(column) {
    const match = operation.exec(lines[i]);
    if (!match || match[1] !== column || ids.has(match[2])) invalid();
    ids.add(match[2]);
    i++;
    return match[2];
  }
  if (!lines.length) invalid();
  while (i < lines.length) {
    const role = /^([a-z][a-z0-9_]*):$/u.exec(lines[i])?.[1];
    if (!role || !safeKey(role) || Object.hasOwn(roles, role)) invalid();
    i++;
    const workspace = readId("workspace");
    const personal = lines[i]?.startsWith("  personal:") ? readId("personal") : undefined;
    const slots = {};
    if (lines[i] === "  slots:") {
      i++;
      const targets = new Set();
      do {
        const slot = input.exec(lines[i]);
        if (!slot || !safeKey(slot[1]) || Object.hasOwn(slots, slot[1]) || targets.has(slot[2]) ||
            slot[2].split(":")[1].split(".").some(part => !part || reserved.has(part))) invalid();
        slots[slot[1]] = slot[2];
        targets.add(slot[2]);
        i++;
      } while (lines[i]?.startsWith("    "));
    }
    const columns = { workspace: { id: workspace, slots } };
    if (personal) {
      const { workspace: address, ...shared } = slots;
      if (!address) invalid();
      columns.personal = { id: personal, slots: shared };
    }
    roles[role] = columns;
    if (lines[i] === "") {
      while (lines[i] === "") i++;
      if (i === lines.length) invalid();
    }
  }
  return roles;
}

export const readOperations = (root = repositoryRoot) => parseOperations(readText(path.join(root, corpus.cliBindings)));
