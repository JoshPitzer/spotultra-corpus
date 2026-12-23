import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../../update-operations/lib/config.mjs";
import { checkDiagnostics } from "../diagnostics.mjs";

test("the Microsoft envelope describes service errors without granting access to unrelated headers", t => {
  const file = loadConfig().corpus.serviceErrors;
  const text = readFileSync(join(repositoryRoot, file), "utf8");
  const root = mkdtempSync(join(tmpdir(), "diagnostic-mappings-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(dirname(join(root, file)), { recursive: true });
  assert.deepEqual(checkDiagnostics(), { errorCodePaths: 7, requestIdHeaders: 5 });
  for (const change of [
    doc => { doc.code_headers = ["authorization"]; },
    doc => { doc.id_headers.push("set-cookie"); },
    doc => { doc.code_paths.push("constructor.name"); },
    doc => { doc.message_paths.push("error.@@message"); },
    doc => { doc.message_paths.push("error.@constructor"); },
    doc => { doc.id_headers.push(doc.id_headers[0]); },
    doc => { doc.detail_codes[0].list = "error..details"; },
    doc => { doc.analysis_services.detail_member = "__proto__"; },
    doc => { doc.analysis_services.error_path = []; },
    doc => { doc.analysis_services.error_path[0] = "__proto__"; },
    doc => { doc.analysis_services.markup.source = "("; },
    doc => { doc.analysis_services.markup.flags = "u"; },
    doc => { doc.message_max_bytes = 100; },
  ]) {
    const doc = JSON.parse(text);
    change(doc);
    writeFileSync(join(root, file), JSON.stringify(doc, null, 2) + "\n");
    assert.throws(() => checkDiagnostics(root), /Invalid Microsoft/, String(change));
  }
  writeFileSync(join(root, file), text.replace(/"code_paths":/u, '"code_paths": [], "code_paths":'));
  assert.throws(() => checkDiagnostics(root), /Invalid Microsoft/);
});
