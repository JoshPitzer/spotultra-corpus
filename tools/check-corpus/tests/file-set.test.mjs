import assert from "node:assert/strict";
import { symlinkSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { removePath, writeFile } from "./support/fixture-corpus.mjs";
import { retire } from "./support/retire.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const link = (root, target, relative) => symlinkSync(path.join(root, target), path.join(root, relative));

describe("file-set check", () => {
  it("passes when every folder holds exactly its expected files", () => {
    assert.deepEqual(checkFixture("file-set"), []);
  });

  it("passes when git-ignored debris sits in content folders", () => {
    const failures = checkFixture("file-set", (root) => {
      writeFile(root, "fabric/.DS_Store", "x");
      writeFile(root, "fabric/1/.DS_Store", "x");
      writeFile(root, "power-bi/1/operation-contract/operation-contract.json~", "x");
      writeFile(root, "onelake/2/evidence.md.swp", "x");
      writeFile(root, "enum/1/Thumbs.db", "x");
      writeFile(root, "enum/2/mapping.dump.json", "x");
    });
    assert.deepEqual(failures, []);
  });

  it("reports a missing shared lifecycle policy", () => {
    const failures = checkFixture("file-set", (root) => removePath(root, "lifecycle-policies.json"));
    assert.deepEqual(codesOf(failures), ["content_missing"]);
  });

  it("reports a missing operation file", () => {
    const failures = checkFixture("file-set", (root) => removePath(root, "fabric/1/evidence.md"));
    assert.deepEqual(failures, [{ code: "operation_file_missing", file: "fabric/1/evidence.md", message: "expected file is missing" }]);
  });

  it("reports extra files and folders inside an operation", () => {
    const failures = checkFixture("file-set", (root) => {
      writeFile(root, "fabric/1/notes.txt", "x");
      writeFile(root, "fabric/1/operation-contract/draft.json", "{}");
      writeFile(root, "fabric/1/extra/a.md", "x");
    });
    assert.deepEqual(codesOf(failures), ["operation_entry_unexpected", "operation_entry_unexpected", "operation_entry_unexpected"]);
    assert.deepEqual(failures.map((failure) => failure.file).sort(), [
      "fabric/1/extra",
      "fabric/1/notes.txt",
      "fabric/1/operation-contract/draft.json",
    ]);
  });

  it("passes when an operation holds search labels and their index", () => {
    const failures = checkFixture("file-set", (root) => {
      writeFile(root, "fabric/1/dimensions/01.json", "{}");
      writeFile(root, "fabric/1/dimensions/02.json", "{}");
      writeFile(root, "fabric/1/index-dimensions.json", "{}");
      writeFile(root, "power-bi/1/index-dimensions.json", "{}");
    });
    assert.deepEqual(failures, []);
  });

  it("reports anything in the labels folder other than numbered label files, and a misnamed index", () => {
    const failures = checkFixture("file-set", (root) => {
      writeFile(root, "fabric/1/dimensions/01.json", "{}");
      writeFile(root, "fabric/1/dimensions/notes.md", "x");
      writeFile(root, "fabric/1/dimensions/synonyms/resources.json", "[]");
      writeFile(root, "fabric/1/index-dimension.json", "{}");
    });
    assert.deepEqual(codesOf(failures), ["operation_entry_unexpected", "operation_entry_unexpected", "operation_entry_unexpected"]);
    assert.deepEqual(failures.map((failure) => failure.file).sort(), [
      "fabric/1/dimensions/notes.md",
      "fabric/1/dimensions/synonyms",
      "fabric/1/index-dimension.json",
    ]);
  });

  it("reports symlinked entries as unexpected and the files they replace as missing", () => {
    const failures = checkFixture("file-set", (root) => {
      removePath(root, "fabric/1/evidence.md");
      link(root, "fabric/2/evidence.md", "fabric/1/evidence.md");
      link(root, "power-bi/1", "power-bi/2");
    });
    assert.deepEqual(
      failures.map((failure) => [failure.code, failure.file]),
      [
        ["plane_entry_unexpected", "power-bi/2"],
        ["operation_file_missing", "fabric/1/evidence.md"],
        ["operation_entry_unexpected", "fabric/1/evidence.md"],
      ],
    );
  });

  it("passes a retired operation without its value directory and value source", () => {
    assert.deepEqual(checkFixture("file-set", (root) => retire(root)), []);
  });

  it("reports a value directory or value source left in a retired operation", () => {
    const failures = checkFixture("file-set", (root) => {
      retire(root);
      writeFile(root, "fabric/2/operation-contract/operation-contract-value-directory.json", "{}");
      writeFile(root, "fabric/2/operation-contract/operation-contract-value-source.json", "{}");
    });
    assert.deepEqual(
      failures.map((failure) => [failure.code, failure.file]),
      [
        ["retired_file_present", "fabric/2/operation-contract/operation-contract-value-directory.json"],
        ["retired_file_present", "fabric/2/operation-contract/operation-contract-value-source.json"],
      ],
    );
  });

  it("still requires every other file of a retired operation", () => {
    const failures = checkFixture("file-set", (root) => {
      retire(root);
      removePath(root, "fabric/2/execution-identity.json");
      writeFile(root, "fabric/2/notes.md", "x");
    });
    assert.deepEqual(codesOf(failures), ["operation_file_missing", "operation_entry_unexpected"]);
  });

  it("reports a stray entry in a plane folder", () => {
    const failures = checkFixture("file-set", (root) => writeFile(root, "onelake/README.md", "x"));
    assert.deepEqual(codesOf(failures), ["plane_entry_unexpected"]);
  });

  it("reports stray entries and missing files in the enum folder", () => {
    const failures = checkFixture("file-set", (root) => {
      writeFile(root, "enum/notes.md", "x");
      writeFile(root, "enum/1/extra.json", "{}");
      removePath(root, "enum/2/mapping.json");
      removePath(root, "enum/index-enum.md");
    });
    assert.deepEqual(codesOf(failures).sort(), [
      "enum_entry_unexpected",
      "enum_entry_unexpected",
      "enum_file_missing",
      "enum_file_missing",
    ]);
  });

  it("reports missing corpus content at the root", () => {
    const failures = checkFixture("file-set", (root) => removePath(root, "routing-index.json"));
    assert.deepEqual(codesOf(failures), ["content_missing"]);
  });

  it("reports root content of the wrong kind, including a symlinked plane folder", () => {
    const failures = checkFixture("file-set", (root) => {
      removePath(root, "index.json");
      writeFile(root, "index.json/a.json", "{}");
      removePath(root, "enum");
      writeFile(root, "enum", "x");
      removePath(root, "onelake");
      link(root, "fabric", "onelake");
    });
    assert.deepEqual(
      failures.map((failure) => [failure.code, failure.file, failure.message]),
      [
        ["content_missing", "index.json", "expected a file"],
        ["content_missing", "enum", "expected a directory"],
        ["content_missing", "onelake", "expected a directory"],
      ],
    );
  });
});
