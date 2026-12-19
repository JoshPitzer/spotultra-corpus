import assert from "node:assert/strict";
import test from "node:test";
import * as fc from "fast-check";
import { readTable } from "../tools/check-corpus/src/corpus/markdown-table.mjs";
import { frontMatter } from "../tools/upstream-refresh/lib/upstream/markdown.mjs";
import { renderMarkdown } from "../tools/upstream-refresh/lib/output/markdown.mjs";
import { result, upstreamRecord } from "../tools/upstream-refresh/test/records.mjs";

const options = { numRuns: 1000 };
const text = fc.string({ maxLength: 128, unit: "grapheme" });
const line = text.map((value) => value.replace(/[\r\n\u2028\u2029]/g, " "));

test("front matter preserves body text and trims only the field edges", async () => {
  await fc.assert(fc.property(line, text, (title, body) => {
    const input = ["---", "title: " + title, "---", body].join("\n");
    assert.deepEqual(frontMatter(input), { fields: { title: title.trim() }, body });
  }), options);
});

test("table rows preserve empty cells, column order and source line numbers", async () => {
  const cell = line.map((value) => value.replaceAll("|", " ").trim());
  await fc.assert(fc.property(fc.array(fc.tuple(cell, cell), { maxLength: 12 }), (pairs) => {
    const rows = pairs.map(([a, b], index) => [String(index), a, b]);
    const input = ["# List", "| ID | Name | Detail |", "| --- | --- | --- |",
      ...rows.map((cells) => "| " + cells.join(" | ") + " |")].join("\n");
    assert.deepEqual(readTable(input), {
      header: ["ID", "Name", "Detail"],
      rows: rows.map((cells, index) => ({ line: index + 4, cells })),
    });
  }), options);
});

test("refresh reports keep pipes and backslashes in one cell", async () => {
  const record = upstreamRecord("GET", "/v1/widgets");
  const sample = result({ corpus: [], upstream: { specs: [record] } });
  const characters = fc.constantFrom("a", " ", "ñ", "山", "\\", "|", "\n");
  await fc.assert(fc.property(fc.array(characters, { maxLength: 80 }), (chars) => {
    const item = { ...sample.new[0], operationId: "Start" + chars.join("") + "End" };
    const report = renderMarkdown({ ...sample, new: [item] });
    const expected = item.operationId.replaceAll("\\", "\\\\").replaceAll("|", "\\|").replaceAll("\n", " ");
    assert.ok(report.includes("| " + expected + " |"));
  }), options);
});
