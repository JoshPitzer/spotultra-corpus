import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const index = JSON.parse(readFileSync(path.join(root, "index.json"), "utf8")).ids;
const documents = Object.entries(index).flatMap(([plane, ids]) => Object.entries(ids).filter(([, entry]) => entry.retired === undefined).map(([id]) => ({
  id: `${plane}/${id}`, document: JSON.parse(readFileSync(path.join(root, plane, id, "operation-contract", "operation-contract-value-source.json"), "utf8")),
})));
const lists = documents.flatMap(({ id, document }) => (document.lists ?? []).map((list) => ({ id, list })));
const conditions = lists.flatMap(({ id, list }) => list.conditions.map((condition) => ({ id, list, condition })));
const members = documents.flatMap(({ id, document }) => document.members.map((member) => ({ id, member })));
const operations = (entries) => new Set(entries.map((entry) => entry.id)).size;
const arrays = (entry) => entry.condition.compare === "child_list" ? 0 : entry.condition.member.slice(entry.list.records.length).split("[]").length - 1;

function reaches(name, entries, least, leastOperations) {
  assert.ok(entries.length >= least, `${name}: ${entries.length} places, expected at least ${least}`);
  assert.ok(operations(entries) >= leastOperations, `${name}: ${operations(entries)} operations, expected at least ${leastOperations}`);
}

test("each rule of the derivation reaches many operations, not the one it was first written for", () => {
  reaches("date conditions", conditions.filter((entry) => entry.condition.compare === "date"), 140, 40);
  reaches("number conditions", conditions.filter((entry) => entry.condition.compare === "number"), 110, 30);
  reaches("child-list conditions", conditions.filter((entry) => entry.condition.compare === "child_list"), 170, 45);
  reaches("child lists bound by two or three inputs", conditions.filter((entry) => entry.condition.compare === "child_list" && entry.condition.child.context.length >= 2), 45, 10);
  reaches("conditions inside one array", conditions.filter((entry) => arrays(entry) === 1), 350, 60);
  reaches("conditions inside two arrays", conditions.filter((entry) => arrays(entry) === 2), 35, 5);
  reaches("conditions inside three arrays", conditions.filter((entry) => arrays(entry) === 3), 8, 2);
  reaches("conditions three or more objects deep", conditions.filter((entry) => entry.condition.compare !== "child_list" && entry.condition.member.slice(entry.list.records.length + 1).split(".").length >= 3), 400, 40);
  reaches("lists shown by more than a name", lists.filter((entry) => entry.list.show.length > 1).map((entry) => ({ id: entry.id })), 40, 40);
  const content = documents.flatMap(({ id, document }) => (document.content ?? []).flatMap((entry) => entry.handed_over_by.map((handOver) => ({ id, handOver }))));
  reaches("content pairs", content, 130, 100);
  reaches("content pairs that carry the read's format", content.filter((entry) => entry.handOver.carries !== undefined), 90, 80);
  reaches("product names on conditions", conditions.filter((entry) => entry.condition.meanings !== undefined), 60, 50);
  const scoped = documents.flatMap(({ id, document }) => (document.choices ?? []).filter((choice) => choice.scope !== undefined).map((choice) => ({ id, choice })));
  reaches("choices confined to values of an enclosing choice", scoped, 19, 18);
  reaches("choices confined inside an array element", scoped.filter((entry) => entry.choice.scope.member.includes("[]")), 3, 3);
});

test("names of values come from the whole corpus by rule, and a ruling adds only a few", () => {
  const named = new Map();
  const take = (ref, meanings) => { if (ref !== undefined && meanings !== undefined) named.set(ref, meanings); };
  for (const entry of members) take(entry.member.source?.enum_ref, entry.member.meanings);
  for (const entry of conditions) take(entry.condition.enum_ref, entry.condition.meanings);
  const values = [...named.values()].reduce((sum, meanings) => sum + Object.keys(meanings).length, 0);
  assert.ok(named.size >= 25, `${named.size} value lists have a named value`);
  assert.ok(values >= 50, `${values} values have a name`);
  const ruled = JSON.parse(readFileSync(path.join(root, "tools", "rulings", "value-source-rulings.json"), "utf8")).value_names;
  const byRuling = new Set(ruled.flatMap((row) => row.enums.flatMap((ref) => Object.keys(row.names).map((value) => `${ref}/${value}`))));
  assert.ok(byRuling.size * 2 < values, `${byRuling.size} of ${values} named values rest on a ruling`);
  const compact = (text) => String(text).toLowerCase().replace(/[\s\-_./]+/gu, "");
  const repeating = [...named.entries()].flatMap(([ref, meanings]) => Object.entries(meanings).flatMap(([value, names]) => names.filter((name) => Number.isNaN(Number(value)) && compact(name).includes(compact(value)) && !byRuling.has(`${ref}/${value}`)).map((name) => `${ref} ${value}: ${name}`)));
  assert.deepEqual(repeating, [], "no name written by rule only repeats its value with more words");
  for (const meanings of named.values()) for (const names of Object.values(meanings)) assert.ok(Array.isArray(names) && names.length > 0 && names.every((name) => typeof name === "string" && name.length > 0));
});

test("the declarations that rest on a ruling are counted, so one that covers a single operation is seen as such", () => {
  const records = members.filter((entry) => entry.member.records !== undefined);
  const signIn = members.filter((entry) => entry.member.sign_in_name !== undefined);
  const lookups = members.filter((entry) => entry.member.lookup !== undefined);
  assert.deepEqual(records.map((entry) => entry.id).sort(), [
    "fabric/291", "fabric/292", "fabric/293", "fabric/348", "fabric/361", "fabric/362", "fabric/364", "fabric/366", "fabric/368", "fabric/369", "fabric/369", "fabric/370", "fabric/371", "fabric/372", "fabric/373", "fabric/374", "fabric/375", "fabric/377", "fabric/378", "fabric/378", "fabric/379", "fabric/379", "fabric/380", "fabric/381", "fabric/399", "fabric/558", "fabric/599", "fabric/826", "fabric/87", "onelake/19", "onelake/20", "onelake/24", "onelake/29", "onelake/30", "onelake/31", "onelake/49", "onelake/50", "onelake/51", "onelake/62", "onelake/63", "onelake/64", "onelake/65", "onelake/66", "onelake/81", "onelake/82", "power-bi/112", "power-bi/185", "power-bi/88",
  ]);
  assert.equal(signIn.length, 4);
  assert.ok(lookups.length >= 10 && signIn.length < lookups.length, `${signIn.length} of ${lookups.length} looked-up principals have a sign-in-name counterpart`);
  assert.ok(readdirSync(path.join(root, "enum")).length > 200);
});

test("the encoding a sibling states is declared for every input that has such a sibling", () => {
  const encoded = members.filter((entry) => entry.member.encoded !== undefined);
  reaches("inputs whose sibling states their encoding", encoded, 90, 90);
  for (const { id, member } of encoded) {
    const sibling = documents.find((entry) => entry.id === id).document.members.find((other) => other.member === member.encoded.when.member);
    assert.equal(sibling?.kind, "fixed_values", `${id} ${member.member}`);
  }
});

test("a number that is a code is offered for equality with the names its source gives, never for a bound, and never left out", () => {
  const coded = conditions.filter((entry) => entry.condition.compare === "fixed_values" && Array.isArray(entry.condition.values) && entry.condition.values.every((value) => typeof value === "number"));
  reaches("number codes offered as allowed values", coded, 4, 3);
  for (const { id, condition } of coded) {
    assert.match(condition.basis, /^ruling:CR-NUMBER-/u, `${id} ${condition.member}`);
    for (const value of Object.keys(condition.meanings ?? {})) assert.ok(condition.values.some((allowed) => String(allowed) === value), `${id} ${condition.member}`);
  }
  const order = conditions.filter((entry) => entry.condition.basis === "ruling:CR-NUMBER-STAGE-ORDER");
  assert.ok(order.length >= 2 && order.every((entry) => entry.condition.compare === "value"), `${order.length} stage order conditions compare for equality`);
});

test("typed lists gain the per-record lists of the general list of their kind", () => {
  const gained = conditions.filter((entry) => entry.condition.basis === "rule:child-list-of-kind");
  reaches("child lists a typed list gains from the general list", gained, 250, 50);
  for (const { id, list, condition } of gained) assert.equal(condition.member, `${list.records}.id`, id);
});
