import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createFixtureCorpus, editJson, editText, removeFixtureCorpus, sourceSpec, writeFile } from "./support/fixture-corpus.mjs";
import { retire } from "./support/retire.mjs";

const tools = fileURLToPath(new URL("../../", import.meta.url));
const read = (file) => JSON.parse(readFileSync(file, "utf8"));

function installedTools(root) {
  for (const name of ["check-corpus/src", "check-corpus/cli.mjs", "check-corpus/config.json", "check-corpus/diagnostics.json",
    "shared", "update-operations/lib", "update-operations/config.json", "upstream-refresh/lib",
    ...readdirSync(path.join(tools, "upstream-refresh")).filter((name) => name.endsWith(".json")).map((name) => "upstream-refresh/" + name),
    "derive-value-sources.manifest.json"]) {
    cpSync(path.join(tools, name), path.join(root, name), { recursive: true });
  }
}

function relocate(from, to, names, replacements, relative = "") {
  for (const entry of readdirSync(path.join(from, relative), { withFileTypes: true })) {
    const file = path.posix.join(relative, entry.name);
    if (entry.isDirectory()) {
      relocate(from, to, names, replacements, file);
    } else {
      let target = file;
      for (const [old, next] of names) target = target.replace(old, next);
      let contents = readFileSync(path.join(from, file), "utf8");
      for (const [old, next] of replacements) contents = contents.replaceAll(old, next);
      writeFile(to, target, contents);
    }
  }
}

test("the public checker reads shared paths, card stems, source annotations and the published rules filename", (t) => {
  const scratch = mkdtempSync(path.join(os.tmpdir(), "checker-layout-"));
  const original = createFixtureCorpus();
  t.after(() => { removeFixtureCorpus(original); rmSync(scratch, { recursive: true, force: true }); });
  const installed = path.join(scratch, "tools");
  const root = path.join(scratch, "corpus");
  installedTools(installed);
  const layoutFile = path.join(installed, "shared/corpus-layout/config.json");
  const layout = read(layoutFile);
  const old = layout.paths;
  const paths = { index: "catalog/ids.json", authoring: "specs.v2",
    enumDirectory: "values", enumRegister: "registry/enumerations.md", enumFiles: { definition: "definition.json", mapping: "used-by.json" },
    itemDirectory: "kinds", itemIndex: "kinds/list.json", itemDefinitions: "kinds/forms", itemDefinition: "outline.json", itemEvidence: "basis.md", itemParts: "pieces",
    contract: "definitions/body.json", valueDirectory: "inputs/directory.json", valueSource: "published/value.json", identity: "auth/identity.json",
    cards: old.cards.map((card) => "guide-" + card) };
  const annotations = { id: "x-local-id", plane: "x-local-plane" };
  writeFileSync(layoutFile, JSON.stringify({ ...layout, paths, annotations }));
  const manifestFile = path.join(installed, "derive-value-sources.manifest.json");
  const manifest = read(manifestFile);
  const [oldRules] = manifest.vocabularies.rules_file;
  const rules = "published-rules.json";
  manifest.vocabularies.rules_file = [rules];
  writeFileSync(manifestFile, JSON.stringify(manifest));
  retire(original);
  const spec = sourceSpec.replace(old.authoring, paths.authoring);
  const names = [[old.itemIndex, paths.itemIndex], [old.itemDefinitions + "/", paths.itemDefinitions + "/"], ["/" + old.itemDefinition, "/" + paths.itemDefinition], [paths.itemDefinitions + "/1/" + old.itemEvidence, paths.itemDefinitions + "/1/" + paths.itemEvidence], [paths.itemDefinitions + "/1/" + old.itemParts + "/", paths.itemDefinitions + "/1/" + paths.itemParts + "/"],
    [old.enumRegister, paths.enumRegister], [old.index, paths.index],
    [old.authoring, paths.authoring], [old.enumDirectory + "/", paths.enumDirectory + "/"],
    [old.enumFiles.definition, paths.enumFiles.definition], [old.enumFiles.mapping, paths.enumFiles.mapping],
    ...["contract", "valueDirectory", "valueSource", "identity"].map((key) => [old[key], paths[key]]),
    [oldRules, rules], ...old.cards.map((card, i) => [card + ".md", paths.cards[i] + ".md"])];
  relocate(original, root, names, [[sourceSpec, spec], [layout.annotations.id, annotations.id], [layout.annotations.plane, annotations.plane],
    [oldRules, rules], ...old.cards.map((card, i) => ["document: " + card, "document: " + paths.cards[i]])]);
  const cli = () => {
    const result = spawnSync(process.execPath, [path.join(installed, "check-corpus/cli.mjs"), "--corpus", root], { encoding: "utf8" });
    assert.ok([0, 1].includes(result.status), result.stderr);
    return JSON.parse(result.stdout);
  };
  assert.deepEqual(cli().detail, []);
  const checkerFile = path.join(installed, "check-corpus/config.json");
  const checker = read(checkerFile);
  Object.assign(checker.sources, { prefix: old.authoring + "/", id_key: layout.annotations.id, plane_key: layout.annotations.plane });
  Object.assign(checker.operation, { contract: old.contract, cards: old.cards, files: [old.valueSource] });
  Object.assign(checker.enum, { directory: old.enumDirectory, register: old.enumRegister, ...old.enumFiles });
  Object.assign(checker.root, { files: [old.index], index: old.index });
  writeFileSync(checkerFile, JSON.stringify(checker));
  assert.deepEqual(cli().detail, []);

  const contract = "power-bi/1/" + paths.contract;
  editJson(root, spec, (doc) => {
    const operation = Object.values(doc.paths).find((entry) => entry.patch).patch;
    operation.parameters = [{ in: "body", name: "body", schema: { type: "object", required: ["id"], properties: { id: { type: "string" } } } }];
    return doc;
  });
  editJson(root, contract, (doc) => ({ ...doc, body: { root: { type: "object" }, members: [{ name: "id", type: "string" }] } }));
  const retired = "fabric/2/" + paths.valueSource;
  writeFile(root, retired, "{}");
  rmSync(path.join(root, paths.enumRegister));
  const card = "fabric/1/" + paths.cards[0] + ".md";
  editText(root, card, (text) => text + "\n" + paths.authoring + "/missing.json\n");
  const mapping = paths.enumDirectory + "/1/" + paths.enumFiles.mapping;
  editJson(root, mapping, (doc) => ({ ...doc, usage: doc.usage.slice(0, 1) }));
  const identity = "fabric/1/" + paths.identity;
  editJson(root, identity, (doc) => ({ ...doc, operation: "wrong" }));
  const directory = "fabric/1/" + paths.valueDirectory;
  rmSync(path.join(root, directory));
  const detail = cli().detail;
  for (const [code, file] of [["source_requirement_missing", contract], ["retired_file_present", retired],
    ["enum_file_missing", paths.enumRegister], ["citation_missing", card], ["enum_mapping_member_unlisted", mapping],
    ["execution_identity_mismatch", identity], ["operation_file_missing", directory]]) {
    assert.ok(detail.some((entry) => entry.code === code && entry.file === file), JSON.stringify(detail));
  }
  assert.equal(existsSync(path.join(root, old.index)), false);
});

test("public citations distinguish external links and resolve the complete configured local path", (t) => {
  const scratch = mkdtempSync(path.join(os.tmpdir(), "checker-citations-"));
  const original = createFixtureCorpus();
  t.after(() => { removeFixtureCorpus(original); rmSync(scratch, { recursive: true, force: true }); });
  const installed = path.join(scratch, "tools");
  installedTools(installed);
  const layoutFile = path.join(installed, "shared/corpus-layout/config.json");
  const layout = read(layoutFile);
  const evidence = "fabric/1/evidence.md";
  for (const authoring of ["docs", "tools/sources/api specs"]) {
    const root = path.join(scratch, "corpus", authoring);
    writeFileSync(layoutFile, JSON.stringify({ ...layout, paths: { ...layout.paths, authoring } }));
    const changes = [[layout.paths.authoring, authoring]];
    relocate(original, root, changes, changes);
    const cli = (expectedStatus) => {
      const result = spawnSync(process.execPath, [path.join(installed, "check-corpus/cli.mjs"), "--corpus", root], { encoding: "utf8" });
      assert.equal(result.status, expectedStatus, result.stderr + result.stdout);
      return JSON.parse(result.stdout).detail;
    };
    const note = authoring + "/demo/field notes.md";
    writeFile(root, note, "A local note.");
    const nested = "https://example.test/reference/(API_(overview))/" + authoring.replaceAll(" ", "%20") + "/summary";
    editText(root, evidence, (text) => text + [
      "", "[Apostrophe](<https://example.test/reader's-guide/docs/overview>)",
      `[Angle](<${nested}>)[Inline](${nested})`,
      "[Escaped](https://example.test/close\\)/docs/remote.json)",
      "[Other scheme](custom:resource(((section)))/docs/remote.json)",
      "[External guide](https://example.test/docs/overview)",
      "https://example.test/a(section)/docs/page?src=docs/remote.json",
      "//example.test/docs/guides", `Source directory: ${authoring}/`, `Local note: \`${note}\`.`, "",
    ].join("\n"));
    assert.deepEqual(cli(0), []);
    if (authoring.includes(" ")) writeFile(root, "tools/sources/api/unrelated.txt", "Partial-prefix directory exists.");
    const initial = readFileSync(path.join(root, evidence), "utf8");
    const url = "https://example.test/guide";
    const remote = `[${url}](${url})`;
    const complex = `[${url}](<https://example.test/reader's-guide/(API_(overview))/docs/summary>)`;
    const existing = `[${url}](<${note}>)`;
    writeFile(root, evidence, initial + `\n${remote}${existing}${complex}\n`);
    assert.deepEqual(cli(0), []);
    const absent = ["before", "between", "after", "destination", "prose"].map((part) => authoring + "/demo/" + part + ".json");
    const link = (target) => `[Local](<${target}>)`;
    writeFile(root, evidence, initial + [
      "", link(absent[0]) + remote + link(absent[1]) + complex + link(absent[2]),
      `[${url}](<${absent[3]}>)`, `Prose ${url}${link(absent[4])}`, "",
    ].join("\n"));
    assert.deepEqual(cli(1), absent.sort().map((value) => ({
      check: "citations", code: "citation_missing", file: evidence, message: value + " does not exist",
    })));
    writeFile(root, evidence, initial);
    const missing = authoring + "/demo/actions/missing.json";
    editText(root, evidence, (text) => text + `[External](${nested})[Local](<${missing}>)\n`);
    rmSync(path.join(root, note));
    assert.deepEqual(cli(1), [missing, note].map((value) => ({
      check: "citations", code: "citation_missing", file: evidence, message: value + " does not exist",
    })));
  }
});

test("only the shared Swagger extension selects the required members of published and fresh subtypes", async (t) => {
  const scratch = mkdtempSync(path.join(os.tmpdir(), "checker-subtype-"));
  const root = createFixtureCorpus();
  t.after(() => { removeFixtureCorpus(root); rmSync(scratch, { recursive: true, force: true }); });
  const installed = path.join(scratch, "tools");
  installedTools(installed);
  const swaggerFile = path.join(installed, "shared/swagger/config.json");
  const extension = "x-fixture-subtype";
  writeFileSync(swaggerFile, JSON.stringify({ ...read(swaggerFile), discriminatorValue: extension }));
  const checkerFile = path.join(installed, "check-corpus/config.json");
  const checker = read(checkerFile);
  checker.source_requirements.keys.discriminator_value = "x-obsolete-subtype";
  writeFileSync(checkerFile, JSON.stringify(checker));
  const definitions = {
    Widget: { type: "object", discriminator: "kind", required: ["kind"], properties: { kind: { type: "string", enum: ["Blue", "Red"] } } },
    BlueWidget: { allOf: [{ $ref: "#/definitions/Widget" }], [extension]: "Blue", required: ["shade"], properties: { shade: { type: "string" } } },
    RedWidget: { allOf: [{ $ref: "#/definitions/Widget" }], [extension]: "Red" },
  };
  const spec = read(path.join(root, sourceSpec));
  const operation = Object.values(spec.paths).flatMap(Object.values).find((op) => op?.["x-spotultra-spotultra-id"] === "1" && op["x-spotultra-plane"] === "Fabric");
  operation.parameters = [{ name: "body", in: "body", required: true, schema: { $ref: "#/definitions/Widget" } }];
  writeFile(root, sourceSpec, JSON.stringify({ ...spec, definitions }));
  const { generateContract } = await import(pathToFileURL(path.join(installed, "update-operations/lib/contract/generate.mjs")));
  const { loadConfig } = await import(pathToFileURL(path.join(installed, "update-operations/lib/config.mjs")));
  const { body } = generateContract({ operation, definitions, method: "get", plane: "Fabric", id: "1", executionIdentity: "either", rules: loadConfig().contract });
  const contract = "fabric/1/operation-contract/operation-contract.json";
  editJson(root, contract, (doc) => ({ ...doc, body }));
  const cli = (status) => {
    const result = spawnSync(process.execPath, [path.join(installed, "check-corpus/cli.mjs"), "--corpus", root], { encoding: "utf8" });
    assert.equal(result.status, status, result.stderr + result.stdout);
    return JSON.parse(result.stdout).detail;
  };
  assert.deepEqual(cli(0), []);
  const blue = body.discriminators[0].branches.find((branch) => branch.value === "Blue");
  assert.deepEqual(blue.required, ["shade"]);
  blue.required = [];
  editJson(root, contract, (doc) => ({ ...doc, body }));
  assert.deepEqual(cli(1), [{
    check: "source-requirements", code: "source_requirement_missing", file: contract, message: 'fabric/1: shade (kind = "Blue")',
  }]);
});
