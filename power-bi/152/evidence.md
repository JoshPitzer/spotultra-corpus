---
plane: PowerBI
spotultra_id: "152"
operation_id: Dataflows_GetDataflow
capability: dataflows/dataflows/get
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 152 — Dataflows_GetDataflow

## Spec source

`tools/sources/authoring/dataflows/actions/dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "152"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflows.json` (spec record)

Exports the specified dataflow definition to a JSON file. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}"]["get"].summary`)
Permissions: this API call can be called by a service principal profile. For more information see Service principal profiles in Power BI Embedded. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}"]["get"].description`)
Required Scope: Dataflow.ReadWrite.All or Dataflow.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}"]["get"].description`)
Response `200 OK` has type `file` and description "Exported Json file" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}"]["get"].responses["200"].description`) — confirming the response body is the dataflow's definition file itself, not a metadata object.

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/get-dataflow

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}`.
URI parameters: `dataflowId` (path, required, string uuid) — the dataflow ID; `groupId` (path, required, string uuid) — the workspace ID.
