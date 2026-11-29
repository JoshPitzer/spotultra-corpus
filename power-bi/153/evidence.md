---
plane: PowerBI
spotultra_id: "153"
operation_id: Dataflows_UpdateDataflow
capability: dataflows/dataflows/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 153 — Dataflows_UpdateDataflow

## Spec source

`tools/sources/authoring/dataflows/actions/dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "153"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflows.json` (spec record)

Updates dataflow properties, capabilities and settings. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}"]["patch"].summary`)
Required Scope: Dataflow.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/update-dataflow

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}`.
URI parameters: `dataflowId` (path, required, string uuid) — the dataflow ID; `groupId` (path, required, string uuid) — the workspace ID.
Request body (`DataflowUpdateRequestMessage`): `name` (string, the new dataflow name), `description` (string, the new dataflow description), `allowNativeQueries` (boolean, whether to allow native queries), `computeEngineBehavior` (enum: computeOptimized, computeOn, computeDisabled — the behavior of the compute engine).
Response `200 OK` with no response body.
Sample request shows `name`, `description`, `allowNativeQueries`, and `computeEngineBehavior` all supplied together in one PATCH body against a workspace- and dataflow-scoped path — confirming this call updates the named dataflow's own properties and settings, not a list or a different resource.
