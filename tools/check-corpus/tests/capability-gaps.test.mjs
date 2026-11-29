import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { writeFile, writeJson } from "./support/fixture-corpus.mjs";
import { retire } from "./support/retire.mjs";
import { checkFixture, codesOf } from "./support/run-check.mjs";

const file = "capability-gaps.json";

const gap = (changes = {}) => ({
  id: "thing-sharing",
  capability: "Share one thing with a person.",
  phrases: ["share thing", "thing permission"],
  statement: "Microsoft offers thing sharing only in the portal.",
  evidence: [{ source: "https://learn.microsoft.com/fabric/things", says: "Sharing a thing is a portal step." }],
  nearest: [{ operation: "power-bi/1", gives: "A widget setting for everyone." }],
  not: [{ operation: "fabric/1", is: "A list of things; it shares nothing." }],
  ...changes,
});

const document = (gaps = [gap()], changes = {}) => ({ document: "capability-gaps", gaps, ...changes });

const withGaps = (value) => (root) => writeJson(root, file, value);

describe("capability-gaps check", () => {
  it("passes when the file is absent", () => {
    assert.deepEqual(checkFixture("capability-gaps"), []);
  });

  it("passes on a sound file, with and without not", () => {
    assert.deepEqual(checkFixture("capability-gaps", withGaps(document())), []);
    const { not: _not, ...withoutNot } = gap();
    assert.deepEqual(checkFixture("capability-gaps", withGaps(document([withoutNot]))), []);
  });

  it("reports unknown keys, missing keys and wrong types, and nothing else", () => {
    const { statement: _statement, ...rest } = gap();
    const failures = checkFixture("capability-gaps", withGaps(document([{ ...rest, phrases: "share thing", extra: true, nearest: [{ operation: 7, gives: "x" }] }], { notes: "" })));
    assert.deepEqual(codesOf(failures), ["capability_gaps_shape", "capability_gaps_shape", "capability_gaps_shape", "capability_gaps_shape", "capability_gaps_shape"]);
    assert.deepEqual(failures.map((failure) => failure.message), [
      "the document has the unknown key notes",
      "gaps[0] has the unknown key extra",
      "gaps[0] lacks the key statement",
      "gaps[0].phrases is not a list",
      "gaps[0].nearest[0].operation is not text",
    ]);
  });

  it("reports empty text and empty required lists", () => {
    const failures = checkFixture("capability-gaps", withGaps(document([gap({ capability: " ", evidence: [], not: [] })])));
    assert.deepEqual(failures, [
      { code: "capability_gaps_empty", file, message: "gaps[0].capability is empty" },
      { code: "capability_gaps_empty", file, message: "gaps[0].evidence is empty" },
    ]);
    assert.deepEqual(codesOf(checkFixture("capability-gaps", withGaps(document([])))), ["capability_gaps_empty"]);
  });

  it("reports a repeated id, a wordless phrase, a repeated phrase and a source that is not an https URL", () => {
    const broken = gap({ phrases: ["share thing", "--", "Sharing  THINGS", "thing share"], evidence: [{ source: "learn.microsoft.com/fabric/things", says: "A portal step." }] });
    const failures = checkFixture("capability-gaps", withGaps(document([broken, gap()])));
    assert.deepEqual(failures, [
      { code: "capability_gaps_phrase_wordless", file, message: "gaps[0].phrases[1] has no word" },
      { code: "capability_gaps_phrase_repeated", file, message: "gaps[0].phrases[2] has the same stemmed words as gaps[0].phrases[0]" },
      { code: "capability_gaps_source_invalid", file, message: "gaps[0].evidence[0].source is not an https URL" },
      { code: "capability_gaps_id_repeated", file, message: "gaps[1].id thing-sharing repeats gaps[0].id" },
    ]);
  });

  it("reports operations that are unknown, retired or named twice in one gap", () => {
    const broken = gap({
      nearest: [{ operation: "fabric/99", gives: "Nothing." }, { operation: "fabric/2", gives: "Nothing." }, { operation: "fabric/1", gives: "A list." }],
      not: [{ operation: "fabric/1", is: "A list." }, { operation: "Fabric/1", is: "A list." }],
    });
    const failures = checkFixture("capability-gaps", (root) => {
      retire(root);
      writeJson(root, file, document([broken]));
    });
    assert.deepEqual(failures, [
      { code: "capability_gaps_operation_unknown", file, message: "gaps[0].nearest[0].operation names fabric/99, which is not in the index" },
      { code: "capability_gaps_operation_retired", file, message: "gaps[0].nearest[1].operation names the retired operation fabric/2" },
      { code: "capability_gaps_operation_repeated", file, message: "gaps[0].not[0].operation names fabric/1 again, after gaps[0].nearest[2].operation" },
      { code: "capability_gaps_operation_unknown", file, message: "gaps[0].not[1].operation names Fabric/1, which is not in the index" },
    ]);
  });

  it("leaves an unparsable file to the documents check, which also checks its header", () => {
    assert.deepEqual(checkFixture("capability-gaps", (root) => writeFile(root, file, "{")), []);
    assert.deepEqual(codesOf(checkFixture("documents", (root) => writeFile(root, file, "{"))), ["json_invalid"]);
    const failures = checkFixture("documents", withGaps(document([gap()], { document: "gaps" })));
    assert.deepEqual(failures, [
      { code: "document_header_mismatch", file, message: 'document is "gaps", expected "capability-gaps"' },
    ]);
  });
});
