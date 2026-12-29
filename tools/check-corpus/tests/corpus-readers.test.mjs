import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseArguments } from "../src/arguments.mjs";
import { loadConfig } from "../src/config.mjs";
import { contractMembers } from "../src/corpus/contract-members.mjs";
import { parseFrontMatter } from "../src/corpus/front-matter.mjs";
import { readTable } from "../src/corpus/markdown-table.mjs";
import { compareNatural } from "../src/order.mjs";

const { resolveMember } = contractMembers(loadConfig().operation.contract_keys);

const contract = {
  body: {
    root: { type: "object" },
    members: [
      { name: "settings", type: "object", members: [{ name: "format", type: "object", members: [{ name: "type", type: "string", enum_ref: 3 }] }] },
      { name: "definition.parts", type: "array", items: { type: "object", members: [{ name: "path", type: "string" }] } },
      { name: "ids", type: "array", items: { type: "string", enum_ref: 4 } },
    ],
  },
  response: {
    variants: [
      { status: 200, root: { type: "array", items: { type: "object", members: [{ name: "id", type: "string" }] } } },
      { status: 202, members: [{ name: "value", type: "array", items: { type: "object", members: [{ name: "properties.state", type: "string" }] } }] },
    ],
  },
};

describe("contract member addresses", () => {
  it("resolves nested, flat dotted, item and root-array members", () => {
    assert.equal(resolveMember(contract, "body:settings.format.type")[0].enum_ref, 3);
    assert.equal(resolveMember(contract, "body:definition.parts[].path")[0].name, "path");
    assert.equal(resolveMember(contract, "body:ids[]")[0].enum_ref, 4);
    assert.equal(resolveMember(contract, "response:[].id")[0].name, "id");
    assert.equal(resolveMember(contract, "response:value[].properties.state")[0].name, "properties.state");
  });

  it("resolves nothing for an absent member, a scalar treated as an array or an unknown section", () => {
    assert.deepEqual(resolveMember(contract, "body:settings.kind"), []);
    assert.deepEqual(resolveMember(contract, "body:settings[].format"), []);
    assert.deepEqual(resolveMember(contract, "query_parameters:settings"), []);
    assert.deepEqual(resolveMember(contract, "settings"), []);
  });
});

describe("card front matter", () => {
  it("reads every value as the raw text after the key, quotes included", () => {
    assert.deepEqual(parseFrontMatter('---\nplane: Fabric\nspotultra_id: "12"\n---\n# x\n'), { plane: "Fabric", spotultra_id: '"12"' });
  });

  it("rejects a missing delimiter or a malformed line", () => {
    assert.equal(parseFrontMatter("plane: Fabric\n---\n"), undefined);
    assert.equal(parseFrontMatter("---\nplane: Fabric\n"), undefined);
    assert.equal(parseFrontMatter("---\nplane Fabric\n---\n"), undefined);
  });
});

describe("markdown table", () => {
  it("reads the header and the rows with their line numbers, skipping the separator", () => {
    assert.deepEqual(readTable("# T\n\n| a | b |\n| --- | :---: |\n| 1 | x |\n|2|y\n"), {
      header: ["a", "b"],
      rows: [
        { line: 5, cells: ["1", "x"] },
        { line: 6, cells: ["2", "y"] },
      ],
    });
  });

  it("reads no header from text without a table", () => {
    assert.deepEqual(readTable("# T\n"), { header: undefined, rows: [] });
  });
});

describe("arguments", () => {
  it("defaults the corpus and accepts --corpus", () => {
    assert.deepEqual(parseArguments([], { corpus: "base" }), { corpus: "base" });
    assert.equal(parseArguments(["--corpus", "elsewhere"], { corpus: "base" }).corpus.endsWith("elsewhere"), true);
  });

  it("rejects unknown flags and a missing value", () => {
    assert.throws(() => parseArguments(["--mode", "x"], { corpus: "base" }), /unknown argument/);
    assert.throws(() => parseArguments(["--corpus"], { corpus: "base" }), /needs a directory/);
  });
});

describe("natural order", () => {
  it("orders digit runs by value", () => {
    assert.deepEqual(["fabric/10", "fabric/2", "enum/1", "fabric/1"].sort(compareNatural), ["enum/1", "fabric/1", "fabric/2", "fabric/10"]);
  });
});
