import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { generateContract } from "../lib/contract/generate.mjs";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";

const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = name => JSON.parse(readFileSync(path.join(root, name), "utf8"));
const config = loadConfig();
const index = read("index.json");

test("transport declarations and binary transfers survive regeneration for every live operation", () => {
  let count = 0;
  for (const [provider, entries] of Object.entries(index.ids)) {
    for (const [id, entry] of Object.entries(entries)) {
      if (entry.retired) continue;
      const key = provider + "/" + id;
      const contract = read(key + "/operation-contract/operation-contract.json");
      const document = read(entry.path);
      const { operation, method } = findOperation(document, contract.plane, id, config.authoring.operationKeys);
      if (!operation["x-spotultra-transport"] && !contract.transport) continue;
      const generated = generateContract({ definitions: document.definitions ?? {}, operation, method, plane: contract.plane, id, executionIdentity: contract.execution_identity, rules: config.contract });
      assert.deepEqual(generated.transport, contract.transport, key);
      for (const name of ["x-ms-meta", "x-ms-undelete-source"]) {
        const member = c => c.header_parameters?.members.find(m => m.name === name);
        const actual = member(contract);
        assert.deepEqual(member(generated), actual, key);
        if (!actual) continue;
        const origin = read(key + "/operation-contract/operation-contract-value-source.json").members.find(m => m.member === "header_parameters:" + name);
        if (name === "x-ms-meta") {
          assert.equal(contract.transport.metadata_header, name, key);
          assert.equal(actual.type, "object", key);
          assert.equal(origin.basis, "ruling:N-H-METADATA", key);
        } else {
          assert.equal(actual.required, false);
          assert.match("?deletionid=123", new RegExp(actual.pattern));
          assert.doesNotMatch("/a/file?deletionid=123", new RegExp(actual.pattern));
          assert.equal(origin.existing, undefined);
          assert.equal(origin.basis, "ruling:N-H-UNDELETE");
        }
      }
      assert.deepEqual(generated.body?.inline_binary, contract.body?.inline_binary, key);
      if (contract.body?.inline_binary) assert.deepEqual(generated.body.root, contract.body.root, key);
      if (contract.transport.xml_root) {
        assert.equal(generated.body.wire_format, "xml", key);
        assert.equal(generated.body.media_type, contract.body.media_type, key);
      }
      if (contract.transport.response_xml_root) {
        assert.equal(generated.response.variants[0].wire_format, "xml", key);
        assert.equal(generated.response.variants[0].media_type, contract.response.variants[0].media_type, key);
      }
      if (contract.transport.zero_content_length) assert.equal(contract.body, undefined, key);
      if (contract.transport.empty_response) assert.ok(contract.response.variants.every(v => !v.root), key);
      if (contract.transport.enforce_artifact_media_types) {
        for (const variant of contract.response.variants) {
          const result = generated.response.variants.find(v => v.status === variant.status);
          assert.deepEqual(result.lifecycle, variant.lifecycle, key);
          assert.deepEqual(result.private_artifact_output, variant.private_artifact_output, key);
        }
      }
      count++;
    }
  }
  assert.ok(count >= 53);
});

test("query returns its stream on 202, append still requires a separate flush", () => {
  const accepted = id => read("onelake/" + id + "/operation-contract/operation-contract.json").response.variants.find(v => v.status === 202);
  assert.equal(accepted(11).lifecycle.kind, "terminal");
  assert.equal(accepted(11).root.type, "binary");
  assert.deepEqual(accepted(11).private_artifact_output.allowed_media_types, ["application/octet-stream", "avro/binary"]);
  assert.equal(accepted(49).lifecycle.kind, "accepted_untrackable");
});

test("names by opening come from the spec copy's response into the contract", () => {
  let count = 0;
  for (const [provider, entries] of Object.entries(index.ids)) {
    for (const [id, entry] of Object.entries(entries)) {
      if (entry.retired) continue;
      const key = provider + "/" + id;
      const contract = read(key + "/operation-contract/operation-contract.json");
      const document = read(entry.path);
      const { operation, method } = findOperation(document, contract.plane, id, config.authoring.operationKeys);
      const declared = Object.values(operation.responses).some(response => response["x-spotultra-names-by-opening"]);
      if (!declared && !contract.response.variants.some(variant => variant.names_by_opening)) continue;
      const generated = generateContract({ definitions: document.definitions ?? {}, operation, method, plane: contract.plane, id, executionIdentity: contract.execution_identity, rules: config.contract });
      for (const variant of contract.response.variants) {
        assert.deepEqual(generated.response.variants.find(v => v.status === variant.status).names_by_opening, variant.names_by_opening, key);
        assert.deepEqual(operation.responses[String(variant.status)]["x-spotultra-names-by-opening"], variant.names_by_opening, key);
      }
      count++;
    }
  }
  assert.ok(count > 0);
});
