import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { readText } from "../lib/files.mjs";
import { learnPageKind, parseLearnPage } from "../lib/upstream/learn.mjs";
import { config, fixtures, rules } from "./helpers.mjs";

const format = config.formats["learn-markdown"];
const page = readText(path.join(fixtures, "learn", "widgets-get-widget.md"));

test("an operation page gives the request, inputs, responses and lifecycle", () => {
  const record = parseLearnPage(page, "widgets/get-widget", rules, format);
  assert.equal(record.operationId, "api.powerbi.com.power-bi.widgets.widgets_getwidget");
  assert.equal(record.method, "GET");
  assert.equal(record.pathKey, "/v1.0/myorg/groups/{groupId}/widgets/{widgetId}");
  assert.deepEqual(record.signature, {
    parameters: ["path:groupId!", "path:widgetId!", "query:$expand"],
    body: ["name!", "notes"],
    responses: { 200: ["id", "name"], 202: ["$root:array"] },
    longRunning: null,
  });
  assert.equal(record.lifecycle.deprecated, true);
  assert.deepEqual(record.lifecycle.links, ["/en-us/rest/api/power-bi/widgets/get-widgets"]);
  assert.equal(record.evidence.updated, "2026-09-01T00:00:00.0000000Z");
});

test("Windows line endings parse the same", () => {
  const record = parseLearnPage(page.replace(/\n/g, "\r\n"), "widgets/get-widget", rules, format);
  assert.equal(record.pathKey, "/v1.0/myorg/groups/{groupId}/widgets/{widgetId}");
});

test("an operation group page is a recognised non-operation page", () => {
  const group = readText(path.join(fixtures, "learn", "widgets.md"));
  assert.equal(learnPageKind(group, "widgets", format), "other");
  assert.equal(parseLearnPage(group, "widgets", rules, format), null);
});

test("an error page or an unknown page kind fails instead of disappearing", () => {
  assert.throws(() => parseLearnPage("<!DOCTYPE html><html><body>Service unavailable</body></html>", "widgets/get-widget", rules, format), /neither an operation page nor a recognised non-operation page \(page_kind: none\)/);
  assert.throws(() => learnPageKind("---\npage_kind: landing\n---\n# Overview", "overview", format), /page_kind: landing/);
});

test("an operation page whose layout changed fails", () => {
  assert.throws(() => parseLearnPage(page.replace("## Responses", "## Response codes"), "widgets/get-widget", rules, format), /no response status in its Responses table/);
  assert.throws(() => parseLearnPage(page.replace("```http", "```text"), "widgets/get-widget", rules, format), /no request line/);
});

test("the section headings come from the configuration", () => {
  const renamed = { ...format, sections: { ...format.sections, body: "Body" } };
  assert.deepEqual(parseLearnPage(page.replace("## Request Body", "## Body"), "widgets/get-widget", rules, renamed).signature.body, ["name!", "notes"]);
});
