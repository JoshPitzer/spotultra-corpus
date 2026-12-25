import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson, removePath, writeFile, writeJson } from "./support/fixture-corpus.mjs";
import { checkFixture } from "./support/run-check.mjs";

const index = "items/index.json";
const definition = "items/definition/1/definition.json";
const content = "items/definition/1/parts/widget.json";
const valueSource = "power-bi/1/operation-contract/operation-contract-value-source.json";
const contract = "power-bi/1/operation-contract/operation-contract.json";

const linking = (id, ...cases) => (root) => {
  editJson(root, contract, (document) => ({ ...document, body: { ...document.body, members: [...document.body.members, { name: "definition.format", type: "string", enum_ref: 2 }] } }));
  editJson(root, valueSource, (document) => ({ ...document, content: (cases.length ? cases : [{}]).map((entry) => ({ input: "body:definition", definition_ref: id, ...entry, handed_over_by: [] })) }));
};

const created = {};
const updated = { replaces: true };

const nestedParts = ["definition.json", "evidence.md", "pages/{page}/visuals/{visual}/visual.json", "plan.yml"];

const nested = (root) => {
  editJson(root, definition, (document) => ({
    ...document, note: "n", on_update: "u",
    parts: [...document.parts, ...nestedParts.map((path) => ({ path, described: true, note: "n", on_update: "u" }))],
    placeholders: [...document.placeholders, { name: "page", note: "n" }],
  }));
  for (const path of nestedParts) writeJson(root, `items/definition/1/parts/${path}`, { document: "item-definition-part", id: 1, type: "array", note: "n", on_update: "u", members: [] });
};

describe("item-definitions check", () => {
  it("passes a described item, linked or not", () => {
    assert.deepEqual(checkFixture("item-definitions"), []);
    assert.deepEqual(checkFixture("item-definitions", linking(1)), []);
  });

  it("reports a reference to no item, and a format the linked operation does not allow", () => {
    assert.deepEqual(checkFixture("item-definitions", linking(7)), [{ code: "item_definition_unknown", file: valueSource, message: "definition_ref 7 names no item" }]);
    const failures = checkFixture("item-definitions", (root) => {
      linking(1)(root);
      editJson(root, definition, (document) => ({ ...document, parts: document.parts.map((part) => ({ ...part, formats: ["Off"] })) }));
    });
    assert.deepEqual(failures, [{ code: "item_format_unknown", file: valueSource, message: "definition 1 has the format Off, which body:definition.format does not allow" }]);
  });

  it("reports a part tied to a member no part describes", () => {
    const failures = checkFixture("item-definitions", (root) => editJson(root, content, (document) => ({ ...document, members: [{ name: "otherFile", type: "string" }] })));
    assert.deepEqual(failures, [{ code: "item_part_member_unknown", file: definition, message: "for_file_name_in names mainFile, which no described part has" }]);
  });

  it("passes described files with the entry's own file name, in sub-folders and with placeholders", () => {
    assert.deepEqual(checkFixture("item-definitions", (root) => { nested(root); linking(1, updated)(root); }), []);
    assert.deepEqual(checkFixture("file-set", nested), []);
    assert.deepEqual(checkFixture("documents", nested), []);
  });

  it("reports a placeholder listed twice and one that no path uses", () => {
    const failures = checkFixture("item-definitions", (root) => editJson(root, definition, (document) => ({ ...document, placeholders: [...document.placeholders, { name: "file_name" }, { name: "page" }] })));
    assert.deepEqual(failures, [
      { code: "item_placeholder_repeated", file: definition, message: "placeholders lists file_name twice" },
      { code: "item_placeholder_unused", file: definition, message: "placeholders lists page, which no part's path has" },
    ]);
  });

  it("reports a path that is not relative or whose braces are not a placeholder", () => {
    const paths = ["/a.json", "a//b.json", "a/", "", "./a.json", "a/../b.json", "..", "{}/a.json", "{a/b}.json", "{a.json"];
    const failures = checkFixture("item-definitions", (root) => editJson(root, definition, (document) => ({ ...document, placeholders: [], parts: [...paths, ".platform", "a/..b/{c}.{d}"].map((path) => ({ path })) })));
    assert.deepEqual(failures.map(({ code, message }) => [code, message]), paths.map((_, position) => ["item_definition_shape", `parts[${position}].path does not have the form part_path`]));
  });

  it("reports a root type other than an array", () => {
    const failures = checkFixture("item-definitions", (root) => editJson(root, content, (document) => ({ ...document, type: "object" })));
    assert.deepEqual(failures, [{ code: "item_definition_shape", file: content, message: "type does not have the form root_type" }]);
  });

  it("reports an index that repeats an entry or disagrees with the folders", () => {
    const failures = checkFixture("item-definitions", (root) => {
      editJson(root, index, (document) => ({ ...document, last_id: 4, items: [...document.items, { ...document.items[0], id: 4, name: "gadget", type: "Gadget" }] }));
      writeJson(root, "items/definition/5/definition.json", { document: "item-definition", id: 5, parts: [] });
    });
    assert.deepEqual(failures.map(({ code, message }) => [code, message]), [
      ["item_index_repeated", 'collection /v1/widgets is repeated'],
      ["item_folder_missing", "item 4 has no definition folder"],
      ["item_folder_unlisted", "is not in items/index.json"],
    ]);
  });

  it("reports a number that is not recorded, given again or above the last one given", () => {
    const failing = (edit) => checkFixture("item-definitions", (root) => editJson(root, index, edit)).map(({ code, message }) => [code, message]);
    assert.deepEqual(failing((document) => ({ ...document, retired: document.retired.slice(1) })), [["item_number_unrecorded", "item 2 is neither in items nor in retired"]]);
    assert.deepEqual(failing((document) => ({ ...document, retired: document.retired.slice(0, 1) })), [["item_number_unrecorded", "item 3 is neither in items nor in retired"]]);
    assert.deepEqual(failing((document) => ({ ...document, retired: [...document.retired, document.retired[0]] })), [["item_number_reused", "item 2 is retired, and its number is given again"]]);
    assert.deepEqual(failing((document) => ({ ...document, retired: [...document.retired, { ...document.retired[0], id: 1 }] })), [["item_number_reused", "item 1 is retired, and its number is given again"]]);
    assert.deepEqual(failing((document) => ({ ...document, last_id: 2 })), [["item_number_beyond", "item 3 is above last_id 2"]]);
  });

  it("lets a type return under a new number", () => {
    assert.deepEqual(checkFixture("item-definitions", (root) => editJson(root, index, (document) => ({ ...document, retired: [{ ...document.retired[0], type: "Widget" }, document.retired[1]] }))), []);
  });

  const stating = (statement) => (root) => {
    editJson(root, definition, (document) => ({ ...document, ...statement.definition, parts: [{ ...document.parts[0], ...statement.part }, document.parts[1]] }));
    editJson(root, content, (document) => ({ ...document, ...statement.content, members: [{ ...document.members[0], members: [{ name: "inner", type: "string", ...statement.member }] }] }));
  };

  it("passes a statement for one case where an operation has that case, and reports it where none has", () => {
    const places = ["definition", "part", "content", "member"];
    const texts = [["on_create", created, updated], ["on_update", updated, created]].flatMap(([key, own, other]) => places.map((place) => ({ statement: { [place]: { [key]: "t" } }, key, place, own, other })));
    const marks = [["create", created, updated], ["update", updated, created]].map(([name, own, other]) => ({ statement: { member: { required_on: name } }, key: `required_on ${name}`, place: "member", own, other }));
    for (const { statement, key, place, own, other } of [...texts, ...marks]) {
      const run = (...cases) => checkFixture("item-definitions", (root) => { linking(1, ...cases)(root); stating(statement)(root); });
      assert.deepEqual(run(own), [], `${place} ${key}`);
      assert.deepEqual(run(own, other), [], `${place} ${key}`);
      assert.deepEqual(run(other), [{ code: "item_case_unused", file: ["definition", "part"].includes(place) ? definition : content, message: `${key} holds for a case of item 1 that no operation has` }], `${place} ${key}`);
    }
  });

  it("reports required beside required_on, and a case that is neither a create nor an update", () => {
    const run = (statement) => checkFixture("item-definitions", (root) => { linking(1, created, updated)(root); stating(statement)(root); }).map(({ code, message }) => [code, message]);
    assert.deepEqual(run({ part: { required_on: "create" } }), [["item_required_twice", "widget.json has both required and required_on"]]);
    assert.deepEqual(run({ member: { required: true, required_on: "update" } }), [["item_required_twice", "inner has both required and required_on"]]);
    assert.deepEqual(run({ member: { required_on: "delete" } }), [["item_definition_shape", "members[0].members[0].required_on does not have the form case"]]);
  });

  it("reports every departure from the shapes, at any depth", () => {
    const failures = checkFixture("item-definitions", (root) => {
      editJson(root, definition, (document) => ({ ...document, parts: [{ path: "widget.json", required: "yes", described: true }] }));
      editJson(root, content, (document) => ({ ...document, members: [{ name: "a", type: "object", members: [{ name: "b", kind: "x" }] }] }));
    });
    assert.deepEqual(failures.map(({ file, message }) => [file, message]), [
      [definition, "parts[0].required is not true or false"],
      [content, "members[0].members[0] has the unknown key kind"],
      [content, "members[0].members[0] lacks the key type"],
    ]);
  });
});

describe("item files", () => {
  it("reports a missing definition and a file no part names", () => {
    const failures = checkFixture("file-set", (root) => {
      removePath(root, definition);
      removePath(root, "items/definition/1/evidence.md");
      writeJson(root, "items/notes.json", {});
    });
    assert.deepEqual(failures.map(({ code, file }) => [code, file]), [
      ["item_entry_unexpected", "items/notes.json"],
      ["item_file_missing", definition],
      ["item_file_missing", "items/definition/1/evidence.md"],
      ["item_entry_unexpected", "items/definition/1/parts"],
    ]);
  });

  it("reports a missing index", () => {
    const failures = checkFixture("file-set", (root) => removePath(root, index));
    assert.deepEqual(failures.map(({ code, file }) => [code, file]), [["item_file_missing", index]]);
  });

  it("reports a missing described file and every unexpected entry at any depth", () => {
    const failures = checkFixture("file-set", (root) => {
      nested(root);
      removePath(root, "items/definition/1/parts/plan.yml");
      writeJson(root, "items/definition/1/widget.json", {});
      writeJson(root, "items/definition/1/parts/other.json", {});
      writeJson(root, "items/definition/1/parts/pages/{page}/visuals/{visual}/other.json", {});
    });
    assert.deepEqual(failures.map(({ code, file }) => [code, file]), [
      ["item_file_missing", "items/definition/1/parts/plan.yml"],
      ["item_entry_unexpected", "items/definition/1/parts/other.json"],
      ["item_entry_unexpected", "items/definition/1/parts/pages/{page}/visuals/{visual}/other.json"],
      ["item_entry_unexpected", "items/definition/1/widget.json"],
    ]);
  });

  it("reports a described file that does not parse, whatever its extension", () => {
    const failures = checkFixture("documents", (root) => {
      nested(root);
      writeFile(root, "items/definition/1/parts/plan.yml", "groups:");
    });
    assert.deepEqual(failures.map(({ code, file }) => [code, file]), [["json_invalid", "items/definition/1/parts/plan.yml"]]);
  });

  it("reports a header or an id that differs from the folder", () => {
    const failures = checkFixture("documents", (root) => {
      editJson(root, definition, (document) => ({ ...document, id: 2 }));
      editJson(root, content, (document) => ({ ...document, document: "enum" }));
    });
    assert.deepEqual(failures.map(({ code, file }) => [code, file]), [
      ["document_identity_mismatch", definition],
      ["document_header_mismatch", content],
    ]);
  });
});
