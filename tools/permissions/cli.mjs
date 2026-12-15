import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { generate } from "./derive.mjs";

const [mode, ...extra] = process.argv.slice(2);
if (!["build", "check"].includes(mode) || extra.length) throw new Error("Usage: node tools/permissions/cli.mjs build|check");
const rules = JSON.parse(readFileSync(new URL("../rulings/permission-rulings.json", import.meta.url), "utf8"));
const output = path.join(repositoryRoot, loadConfig().corpus.operationPermissions);
const doc = generate(repositoryRoot, rules);
const entries = Object.entries(doc.operations);
const rows = entries.map(([key, value]) => "    " + JSON.stringify(key) + ": " + JSON.stringify(value));
const text = ['{', '  "document": ' + JSON.stringify(doc.document) + ',', '  "operations": {', rows.join(",\n"), '  }', '}', ''].join("\n");
if (mode === "build") writeFileSync(output, text);
else if (text !== readFileSync(output, "utf8")) throw new Error("Stale operation permissions. Run node tools/permissions/cli.mjs build.");
const summary = {};
for (const [, { kind }] of entries) summary[kind] = (summary[kind] ?? 0) + 1;
console.log(JSON.stringify({ operations: entries.length, ...summary }));
