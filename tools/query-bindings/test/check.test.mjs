import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { loadConfig } from "../../update-operations/lib/config.mjs";
import { check } from "../check.mjs";
import { settings } from "../config.mjs";

const { corpus } = loadConfig();
const cli = fileURLToPath(new URL("../cli.mjs", import.meta.url));

const tables = () => ({ format: "tables", tables: ["tables"], columns: "columns", column_name: "name", column_type: "type", rows: "rows" });

const remedy = { text: { source: "^Missing", flags: "u" }, operation: "fabric/1", reason: "It was made a short time ago" };

function bindings() {
  return {
    languages: {
      first: { routes: [{ tool: { server: "vendor/store", name: "run", effect: "undetermined", rejection: { codes: [-1], text: { source: "^Error (-\\d+)", flags: "u" } } }, result: { format: "csv", block: ["text"] }, input: { item: { from: "resource" }, texts: [{ from: "query" }], limit: 5 } }] },
      second: {
        lookup: { operation: "fabric/1", input: { "path:itemId": { from: "resource" } }, returns: { address: ["uri"] } },
        routes: [
          { result: tables(), when: { source: "^\\.", flags: "u" }, operation: "fabric/2", input: { "host:serviceUri": { from: "address" }, "body:text": { from: "query" } } },
          { result: tables(), operation: "fabric/2", input: { "host:serviceUri": { from: "address" }, "body:text": { from: "query" } } },
        ],
      },
    },
  };
}

function fixture(t, change = () => {}) {
  const root = mkdtempSync(path.join(tmpdir(), "query-bindings-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const write = (file, value) => {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    writeFileSync(path.join(root, file), JSON.stringify(value));
  };
  const document = bindings();
  change(document.languages);
  write(corpus.queryLanguages, document);
  write(corpus.index, { ids: { fabric: { 1: {}, 2: {}, 3: { [settings.retired]: {} } } } });
  write(path.join("fabric/1", corpus.contract), { path_parameters: { members: [{ name: "itemId", required: true }] } });
  write(path.join("fabric/2", corpus.contract), { host_parameters: { members: [{ name: "serviceUri", required: true }] }, body: { members: [{ name: "text", required: true }, { name: "note", required: false }, { name: "mode", required: true, fixed_value: "x" }] } });
  write(path.join(corpus.servers, "vendor/store", corpus.serverTools), { run: ["item", "texts", "limit"] });
  return root;
}

test("the committed bindings hold", () => {
  assert.deepEqual(check().problems, []);
});

test("bindings to known tools, operations, inputs and values pass", (t) => {
  assert.deepEqual(check(fixture(t)), { languages: 2, routes: 3, problems: [] });
});

for (const [name, change, problem] of [
  ["an operation that is not in the index", ({ second }) => { second.routes[1].operation = "fabric/9"; }, "second.routes[1]: fabric/9 is not a live operation"],
  ["a retired operation", ({ second }) => { second.lookup.operation = "fabric/3"; }, "second.lookup: fabric/3 is not a live operation"],
  ["an input the contract lacks", ({ second }) => { second.routes[0].input["body:other"] = 1; }, "second.routes[0]: fabric/2 takes no input body:other"],
  ["an input in the wrong section", ({ second }) => { second.lookup.input["query:itemId"] = 1; }, "second.lookup: fabric/1 takes no input query:itemId"],
  ["an input only the server sets", ({ second }) => { second.routes[1].input["body:mode"] = "y"; }, "second.routes[1]: fabric/2 takes no input body:mode"],
  ["a missing required input", ({ second }) => { delete second.routes[1].input["body:text"]; }, "second.routes[1]: fabric/2 needs the input body:text"],
  ["a last route with a condition", ({ second }) => { second.routes.pop(); }, "second: the last route must match every query, so it takes no condition"],
  ["a language without routes", ({ first }) => { first.routes = []; }, "first: the last route must match every query, so it takes no condition"],
  ["an unknown format", ({ first }) => { first.routes[0].result.format = "xml"; }, "first.routes[0]: xml is not a result format"],
  ["a result without a member its format needs", ({ second }) => { delete second.routes[1].result.rows; }, "second.routes[1]: the tables result needs rows"],
  ["a records result without a member it needs", ({ second }) => { second.routes[1].result = { format: "records", results: ["results"], tables: ["tables"], rows: "rows", failure: "error", failure_code: "code" }; }, "second.routes[1]: the records result needs cut_codes"],
  ["a row limit that is not a count", ({ first }) => { first.routes[0].row_limit = 0; }, "first.routes[0]: the row limit must be a positive integer"],
  ["an unknown effect", ({ first }) => { first.routes[0].tool.effect = "none"; }, "first.routes[0]: none is not an effect"],
  ...[(tool) => { delete tool.rejection; }, (tool) => { tool.rejection.codes = ["-1"]; }, (tool) => { tool.rejection.text.source = "^Error"; }, (tool) => { tool.rejection.text.source = "("; }].map((change, index) => [
    `a tool of undetermined effect without usable rejection codes (${index + 1})`, ({ first }) => { change(first.routes[0].tool); }, `first.routes[0]: ${settings.messages.rejectionInvalid.replace("{where}: ", "")}`,
  ]),
  ["a remedy without its reason", ({ first }) => { first.routes[0].remedies = [{ ...remedy, reason: "" }]; }, `first.routes[0].remedies[0]: ${settings.messages.remedyInvalid.replace("{where}: ", "")}`],
  ["a remedy through a retired operation", ({ second }) => { second.routes[1].remedies = [remedy, { ...remedy, operation: "fabric/3" }]; }, "second.routes[1].remedies[1]: fabric/3 is not a live operation"],
  ["an unknown server", ({ first }) => { first.routes[0].tool.server = "vendor/none"; }, "first.routes[0]: vendor/none has no tool run"],
  ["an unknown tool", ({ first }) => { first.routes[0].tool.name = "walk"; }, "first.routes[0]: vendor/store has no tool walk"],
  ["an unknown tool argument", ({ first }) => { first.routes[0].input.extra = 1; }, "first.routes[0]: vendor/store run takes no argument extra"],
  ["a value nobody gives", ({ first }) => { first.routes[0].input.texts = [{ from: "address" }]; }, "first.routes[0]: address is neither a request field nor a value the lookup returns"],
  ["a lookup that reads its own result", ({ second }) => { second.lookup.input["path:itemId"] = { from: "address" }; }, "second.lookup: address is neither a request field nor a value the lookup returns"],
  ["a route with two targets", ({ first }) => { first.routes[0].operation = "fabric/2"; }, "first.routes[0]: a route names either a tool or an operation"],
]) {
  test(`${name} is reported`, (t) => {
    assert.deepEqual(check(fixture(t, change)).problems, [problem]);
  });
}

test("a complete records result passes", (t) => {
  const change = ({ second }) => { second.routes[1].result = { format: "records", results: ["results"], tables: ["tables"], rows: "rows", failure: "error", failure_code: "code", cut_codes: ["Cut"] }; };
  assert.deepEqual(check(fixture(t, change)).problems, []);
});

test("a pattern that does not compile is reported", (t) => {
  const [problem, ...others] = check(fixture(t, ({ second }) => { second.routes[0].when.source = "("; })).problems;
  assert.match(problem, /^second\.routes\[0\]: \( does not compile/u);
  assert.deepEqual(others, []);
});

test("the command line exits 0 when the bindings hold, 1 on a problem and 2 on unknown arguments", (t) => {
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" }).status;
  assert.equal(run(settings.cli.corpusOption, fixture(t)), 0);
  assert.equal(run(settings.cli.corpusOption, fixture(t, ({ first }) => { first.routes[0].tool.name = "walk"; })), 1);
  assert.equal(run("--other"), 2);
});
