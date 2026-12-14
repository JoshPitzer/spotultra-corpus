import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { loadConfig, repositoryRoot } from "../lib/config.mjs";
import { generateContract } from "../lib/contract/generate.mjs";
import { findOperation } from "../lib/spec/authoring.mjs";
const root = process.env.SPOTULTRA_CORPUS_TEST_ROOT ?? repositoryRoot;
const read = (file) => JSON.parse(readFileSync(path.join(root, file), "utf8"));
const config = loadConfig();
const index = read("index.json");
const ids = ["15", "16", "19", "20", "115", "116", "118", "119", "122", "123", "131", "132", "158", "159", "161", "162", "214", "215", "217", "218", "229", "230", "232", "233", "236", "237", "239", "240", "243", "244", "246", "247", "278", "279", "281", "282", "319", "320", "322", "323", "329", "330", "332", "333", "336", "337", "339", "340", "385", "386", "388", "389", "392", "393", "395", "396", "403", "404", "406", "407", "432", "433", "435", "436", "489", "490", "492", "493", "534", "535", "537", "538", "559", "560", "562", "563", "604", "605", "607", "608", "615", "616", "619", "620", "637", "638", "640", "641", "765", "766", "788", "799", "817", "877", "878", "879", "905", "908", "910"];
const logicalSources = new Set(["tools/sources/authoring/agents/actions/operations-agent.json", "tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json", "tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json", "tools/sources/authoring/azure-databricks-storages/actions/azure-databricks-storage.json", "tools/sources/authoring/data-factory/actions/mounted-data-factory.json", "tools/sources/authoring/dataflows/actions/dataflows.json", "tools/sources/authoring/eventhouse/actions/eventhouse.json", "tools/sources/authoring/eventstream/actions/custom-stream-connector.json", "tools/sources/authoring/graph/actions/graph-model.json", "tools/sources/authoring/graph/actions/graph-queryset.json", "tools/sources/authoring/graphql-api/actions/graphql-api.json", "tools/sources/authoring/kql/actions/kql-dashboard.json", "tools/sources/authoring/kql/actions/kql-database.json", "tools/sources/authoring/kql/actions/kql-queryset.json", "tools/sources/authoring/maps/actions/map.json", "tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json", "tools/sources/authoring/ontologies/actions/digital-twin-builder.json", "tools/sources/authoring/reflexes/actions/reflex.json", "tools/sources/authoring/spark/actions/environment.json", "tools/sources/authoring/spark/actions/spark-job-definition.json", "tools/sources/authoring/sql/actions/sql-database.json", "tools/sources/authoring/user-data-functions/actions/user-data-function.json"]);
const recencySource = "tools/sources/authoring/connections/actions/connections.json";
const pagingSource = "tools/sources/authoring/shares/actions/share.json";
function membersOf(members) {
  return (members ?? []).flatMap((member) => [member, ...membersOf(member.items?.members), ...membersOf(member.members)]);
}
for (const id of ids) {
  for (const [label, generated] of [["source", true], ["published", false]]) {
    test(`fabric/${id} explicitly types its observed optional null metadata (${label})`, () => {
      let contract = read(`fabric/${id}/operation-contract/operation-contract.json`);
      if (generated) {
        const source = read(index.ids.fabric[id].path);
        const found = findOperation(source, "Fabric", id, config.authoring.operationKeys);
        contract = generateContract({ definitions: source.definitions ?? {}, operation: found.operation, method: found.method, plane: "Fabric", id, executionIdentity: contract.execution_identity, rules: config.contract });
      }
      const members = contract.response.variants.flatMap((variant) => membersOf(variant.members));
      const targets = members.filter((member) => (logicalSources.has(index.ids.fabric[id].path) && member.name === "logicalId") || (index.ids.fabric[id].path === recencySource && /connectionRecency\.(lastBoundDateTime|lastCredentialUsedDateTime|myLastBoundDateTime|myLastCredentialUsedDateTime)$/.test(member.name)) || (index.ids.fabric[id].path === pagingSource && ["continuationToken", "continuationUri"].includes(member.name)));
      assert.ok(targets.length > 0);
      for (const member of targets) {
        assert.equal(member.type, "string");
        assert.equal(member.always_present, false);
        assert.equal(member.nullable, true);
        if (member.name === "logicalId") assert.equal(member.format, "uuid");
      }
      for (const member of members.filter((member) => member.name === "connectionRecency.createdDateTime")) assert.notEqual(member.nullable, true);
    });
  }
}
