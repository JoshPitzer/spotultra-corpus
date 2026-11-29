import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson, editText } from "./support/fixture-corpus.mjs";
import { checkFixture } from "./support/run-check.mjs";

const unlisted = "6F2A1C3E-0B4D-4E5F-8A9B-1C2D3E4F5A6B";

const hyphenless = unlisted.replaceAll("-", "").toLowerCase();

const appendToEvidence = (line) => (root) => editText(root, "fabric/1/evidence.md", (text) => `${text}${line}\n`);

describe("identifiers check", () => {
  it("passes when only allowlisted GUIDs appear", () => {
    assert.deepEqual(checkFixture("identifiers"), []);
  });

  it("passes on commit ids and SHA-256 digests and on an allowlisted GUID without hyphens", () => {
    const failures = checkFixture(
      "identifiers",
      appendToEvidence(`commit ${"3f8600f9".repeat(5)}, sha256 ${"69286f2e".repeat(8)}, tenant ${"0".repeat(32)}`),
    );
    assert.deepEqual(failures, []);
  });

  it("reports each unlisted GUID once per file, case-insensitively", () => {
    const failures = checkFixture("identifiers", (root) => {
      appendToEvidence(`${unlisted} and ${unlisted.toLowerCase()}`)(root);
      editJson(root, "enum/1/enum.json", (document) => ({ ...document, values: [...document.values, unlisted] }));
    });
    assert.deepEqual(failures, [
      { code: "guid_unlisted", file: "enum/1/enum.json", message: `${unlisted.toLowerCase()} is not on the allowlist (occurrences: 1)` },
      { code: "guid_unlisted", file: "fabric/1/evidence.md", message: `${unlisted.toLowerCase()} is not on the allowlist (occurrences: 2)` },
    ]);
  });

  it("reports a GUID embedded in a longer token or after percent-encoding", () => {
    const failures = checkFixture("identifiers", appendToEvidence(`x${unlisted}0 a%2F${unlisted} q%3D${unlisted}`));
    assert.deepEqual(failures, [
      { code: "guid_unlisted", file: "fabric/1/evidence.md", message: `${unlisted.toLowerCase()} is not on the allowlist (occurrences: 3)` },
    ]);
  });

  it("reports a GUID written without hyphens, alone or joined to other hexadecimal digits", () => {
    const failures = checkFixture("identifiers", appendToEvidence(`${hyphenless} a%2F${hyphenless}`));
    assert.deepEqual(
      failures.map((failure) => failure.message),
      [`${hyphenless} is not on the allowlist (occurrences: 1)`, `2f${hyphenless} is not on the allowlist (occurrences: 1)`],
    );
  });
});
