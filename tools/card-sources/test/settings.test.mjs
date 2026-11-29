import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { it } from "node:test";
import { specCache } from "../src/context.mjs";
import { readOperations } from "../src/corpus/operations.mjs";
import { operationPassages } from "../src/passages/operation.mjs";
import { parseArguments } from "../src/arguments.mjs";
import { run } from "../src/commands/run.mjs";
import { loadConfig } from "../src/config.mjs";
import { selectOperations } from "../src/corpus/select.mjs";
import { actionFor } from "../src/passages/action.mjs";
import { units } from "../src/passages/units.mjs";
import { documentForUrl, loadDocumentation } from "../src/sources/documentation.mjs";
import { findInSpec } from "../src/sources/spec.mjs";
import { createFixture, docsUrl } from "./support/fixture.mjs";

it("uses the coverage threshold before configured locator preference", () => {
  const config = loadConfig();
  const own = ["paths", "/own", "get"];
  const spec = { policy: config.locator_policy, strings: [
    { locator: "own", trail: own, text: " same words here " },
    { locator: "path", trail: ["paths", "/other"], text: " same words " },
    { locator: "other", trail: ["definitions"], text: " same words " },
  ] };
  const parts = [["same", "words"]];
  assert.equal(findInSpec(spec, parts, own), "path");
  assert.equal(findInSpec(spec, parts, own, 0.6), "own");
  spec.policy.preference = ["other", "paths", "own"];
  assert.equal(findInSpec(spec, parts, own, 0.6), "other");
  assert.equal(findInSpec(spec, [["absent"]], null), null);
});

it("uses configured section, subsection, fence and action vocabulary", () => {
  const config = loadConfig();
  Object.assign(config.markdown, { section: "==", subsection: "===", fence: "~~~" });
  config.vocabulary.kind.code = "sample";
  const [unit] = units(["== Sources", "=== Citation", "~~~", "=== Literal", "~~~"], 0, config);
  assert.deepEqual([unit.section, unit.heading, unit.kind], ["Sources", "Citation", "sample"]);
  const passage = { kind: config.vocabulary.kind.statement, attribution: { kind: config.vocabulary.source.reference } };
  config.vocabulary.action.review = "inspect";
  assert.equal(actionFor(passage, { source: config.vocabulary.source.unchecked }, config), "inspect");
  assert.equal(actionFor(passage, { source: config.vocabulary.source.reference }, config), config.vocabulary.action.rewrite);
  config.action_rules.unshift({ attribution: "reference", action: "none" });
  assert.equal(actionFor(passage, { source: config.vocabulary.source.reference }, config), config.vocabulary.action.none);
});

it("reads a configured directory document and uses configured fetch and entity settings", async (t) => {
  const f = createFixture();
  t.after(() => f.remove());
  const config = loadConfig();
  const folder = path.join(f.docs, "docs/area/pools");
  mkdirSync(folder);
  writeFileSync(path.join(folder, "entry.txt"), "directory content");
  config.markdown.extension = ".txt";
  config.documentation.page_stems = ["{relative}/entry"];
  const docs = loadDocumentation(f.docs, "docs", config.patterns, config);
  assert.equal(documentForUrl(docs, docsUrl, config.patterns, "docs", config).path, "docs/area/pools/entry.txt");
  config.markdown.extension = ".md";
  config.cli.commands.reference = "fetch-citations";
  config.fetch.agent_header = "x-fixture-agent";
  config.html.entities.fixture = "decoded";
  const out = path.join(f.root, "pages.json");
  const fetched = await run({ command: "fetch-citations", corpus: f.corpus, out }, config, async (_url, init) => {
    assert.equal(init.headers["x-fixture-agent"], config.fetch.user_agent);
    return new Response("<main>&fixture;</main>");
  });
  assert.equal(fetched.report.fetched, 2);
  const pages = JSON.parse(readFileSync(out, "utf8"));
  assert.deepEqual(Object.values(pages), ["decoded", "decoded"]);
});

it("routes renamed commands, selectors, flags, reports and refusals", async (t) => {
  const f = createFixture();
  t.after(() => f.remove());
  const config = loadConfig();
  config.cli.commands.measure = "assess";
  config.cli.valued["--root"] = "corpus";
  config.cli.flags["--verbose"] = "detail";
  config.cli.all = "*";
  config.report_dimensions = ["kind"];
  const opts = parseArguments(["assess", "--root", f.corpus, "--verbose"], {}, config);
  const result = await run(opts, config);
  assert.ok(result.report.tally.length);
  assert.deepEqual(Object.keys(result.report.tally[0]), ["kind", "count"]);
  assert.deepEqual(selectOperations([1, 2], "*", config), [1, 2]);
  config.messages.output_inside = "outside only";
  await assert.rejects(run({ command: config.cli.commands.reference, corpus: f.corpus, out: path.join(f.corpus, "cache") }, config), /outside only/);
  config.diagnostics.reference_quote = { code: "sample", message: "source={target}" };
  const check = await run({ command: config.cli.commands.check, corpus: f.corpus }, config);
  assert.ok(check.report.detail.some((row) => row.code === "sample" && row.message.startsWith("source=https://")));
});


it("reads relocated corpus inputs and uses renamed annotations for the operation's locator", async (t) => {
  const f = createFixture();
  t.after(() => f.remove());
  const toolSettings = new URL("../config.json", import.meta.url);
  const settings = JSON.parse(readFileSync(toolSettings, "utf8"));
  const layout = JSON.parse(readFileSync(new URL(settings.layout_file, toolSettings), "utf8"));
  const swagger = JSON.parse(readFileSync(new URL(settings.swagger_file, toolSettings), "utf8"));
  swagger.pathSections[0] = "routes";
  settings.swagger_file = "swagger.json";
  writeFileSync(path.join(f.root, settings.swagger_file), JSON.stringify(swagger));
  settings.layout_file = "layout.json";
  layout.paths.index = "catalog.json";
  layout.paths.authoring = "specs+fixtures";
  layout.paths.identity = "identity.json";
  layout.paths.cards = ["sample"];
  layout.annotations = { id: "demo-id", plane: "demo-plane" };
  writeFileSync(path.join(f.root, "layout.json"), JSON.stringify(layout));
  const file = path.join(f.root, "card-settings.json");
  writeFileSync(file, JSON.stringify(settings));
  const config = loadConfig(file);
  const specPath = layout.paths.authoring + "/relative.json";
  f.write(layout.paths.index, JSON.stringify({ ids: { fabric: { 1: { path: specPath } } } }));
  f.write(specPath, JSON.stringify({ routes: {
    "/other": { get: { summary: "The same exact statement." } },
    "/selected": { get: { "demo-id": "1", "demo-plane": "Fabric", summary: "The same exact statement." } },
  } }));
  const op = "fabric/1/";
  f.write(op + "sample.md", ["## Documentation sources", "### \x60" + specPath + "\x60 (spec record)", '"The same exact statement."'].join("\n"));
  f.write(op + layout.paths.identity, JSON.stringify({ authority: [{ source: specPath, statement: "The same exact statement." }] }));
  const [operation] = readOperations(f.corpus, config);
  const passages = operationPassages(f.corpus, operation, specCache(f.corpus, config), {}, config);
  assert.deepEqual(passages.map((p) => [p.kind, p.attribution.target, p.verdict.locators]), [
    ["quote", specPath, ['routes["/selected"]["get"].summary']],
    ["authority", specPath, ['routes["/selected"]["get"].summary']],
  ]);
  assert.ok(config.patterns.locatorSuffix.test(' (`routes["/selected"]["get"].summary`)'));
  assert.equal(config.patterns.specSource.test("specssfixtures/relative.json"), false);
  const result = await run({ command: "check", corpus: f.corpus }, config);
  assert.equal(result.failed, false);
});
