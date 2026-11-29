import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const records = pathToFileURL(path.join(here, "records.mjs")).href;
const markdown = pathToFileURL(path.join(here, "..", "lib", "output", "markdown.mjs")).href;

const program = `
import { corpusOperation, result, upstreamRecord } from ${JSON.stringify(records)};
import { renderMarkdown } from ${JSON.stringify(markdown)};
const paths = ["/v1/z", "/v1/aa", "/v1/Z", "/v1/ä", "/{a}/x", "/common/x", "/v1/b?preview=false", "/v1/b?beta=false"];
const output = result({ corpus: [corpusOperation("1", "GET", "/v1/b"), corpusOperation("2", "GET", "/v1/gone")], upstream: { specs: paths.map((p) => upstreamRecord("GET", p)) } });
process.stdout.write(JSON.stringify({ locale: ["aa", "z"].sort((a, b) => a.localeCompare(b)), output, markdown: renderMarkdown(output) }));
`;

function run(locale) {
  return JSON.parse(execFileSync(process.execPath, ["--input-type=module", "-e", program], { encoding: "utf8", env: { ...process.env, LC_ALL: locale, LANG: locale } }));
}

test("output and released-route choice do not depend on the locale", () => {
  const english = run("en_US.UTF-8");
  const danish = run("da_DK.UTF-8");
  assert.deepEqual(danish.output, english.output);
  assert.equal(danish.markdown, english.markdown);
  const keys = english.output.new.map((record) => record.key);
  assert.deepEqual(keys, [...keys].sort());
  assert.equal(english.output.operations[0].key, "GET /v1/b?beta=false");
});
