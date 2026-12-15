import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { checkBindings } from "../check.mjs";

const document = JSON.parse(readFileSync(new URL("../../../cli-operation-bindings.json", import.meta.url), "utf8"));

test("all CLI bindings point to live operations and usable request fields", () => {
  assert.deepEqual(checkBindings(), { roles: 34, bindings: 45, personal: 11, inputs: 128 });
});

test("invalid identities, columns, required inputs and request targets block publication", () => {
  for (const change of [
    rows => { rows.read_workspace.workspace.id = "onelake/1"; },
    rows => { rows.read_workspace.workspace.id = "fabric/999999"; },
    rows => { rows.read_workspace.workspace.name += "Other"; },
    rows => { rows.read_workspace.workspace.path += "/other"; },
    rows => { rows.other = rows.read_workspace; },
    rows => { rows.read_model.extra = {}; },
    rows => { delete rows.read_model.workspace; },
    rows => { delete rows.read_model.personal.slots.item; },
    rows => { rows.read_model.workspace.slots.item = "path:groupId"; },
    rows => { rows.read_workspace.workspace.slots.workspace = "path:other"; },
    rows => { rows.upload_file.workspace.slots.content = "body:content"; },
    rows => { rows.create_shortcut.workspace.slots.target = "body:target.oneLake"; },
    rows => { rows.read_schedule.personal.slots.workspace = "path:groupId"; },
    rows => { rows.read_file.workspace.slots.version = "header:x-ms-version"; },
  ]) {
    const copy = structuredClone(document);
    change(copy.operations);
    assert.throws(() => checkBindings(undefined, copy), /CLI|slot|variant/u, String(change));
  }
});
