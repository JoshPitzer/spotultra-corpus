import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { repositoryRoot } from "../lib/config.mjs";
import { serializeJson } from "../lib/files.mjs";
import { printLike } from "../lib/json/print.mjs";
import { config } from "./support/fixture.mjs";

function specCopies() {
  const root = path.join(repositoryRoot, config.corpus.authoring);
  return readdirSync(root, { withFileTypes: true })
    .filter((family) => family.isDirectory())
    .flatMap((family) => readdirSync(path.join(root, family.name, "actions")).map((name) => path.join(root, family.name, "actions", name)));
}

test("reproduces every committed spec copy byte for byte when it is unchanged", () => {
  const files = specCopies();
  assert.ok(files.length > 0);
  const differing = files.filter((file) => {
    const text = readFileSync(file, "utf8");
    return printLike(JSON.parse(text), text) !== text;
  });
  assert.deepEqual(differing, []);
});

test("keeps the order of integer-like keys and the escaping of an unchanged document", () => {
  const text = '{\n  "responses": {\n    "202": {\n      "description": "Accepted \\u2014 later"\n    },\n    "201": {\n      "description": "Created"\n    }\n  },\n  "size": 1.0\n}\n';
  assert.notEqual(serializeJson(JSON.parse(text)), text);
  assert.equal(printLike(JSON.parse(text), text), text);
});

test("writes a changed value in the file's own style and new keys in JavaScript order", () => {
  const text = '{\n  "a": "x \\u2013 y",\n  "responses": {\n    "202": {},\n    "201": {}\n  }\n}\n';
  const value = JSON.parse(text);
  value.a = "x — z";
  value.responses["200"] = {};
  assert.equal(printLike(value, text), '{\n  "a": "x \\u2014 z",\n  "responses": {\n    "200": {},\n    "201": {},\n    "202": {}\n  }\n}\n');
  const raw = '{\n  "a": "x – y"\n}\n';
  assert.equal(printLike({ a: "x — z" }, raw), '{\n  "a": "x — z"\n}\n');
});

test("writes a new document as the plain serializer does", () => {
  const value = { swagger: "2.0", paths: {}, list: [1, "two", null, { deep: [] }] };
  assert.equal(printLike(value, null), serializeJson(value));
});
