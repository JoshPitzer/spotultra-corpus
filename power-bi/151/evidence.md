---
plane: PowerBI
spotultra_id: "151"
operation_id: Dataflows_DeleteDataflow
capability: dataflows/dataflows/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 151 — Dataflows_DeleteDataflow

## Spec source

`tools/sources/authoring/dataflows/actions/dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "151"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflows.json` (spec record)

Deletes a dataflow from Power BI data prep storage, including its definition file and model. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}"]["delete"].summary`)
Permissions: this API call can be called by a service principal profile. For more information see Service principal profiles in Power BI Embedded. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}"]["delete"].description`)
Required Scope: Dataflow.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/delete-dataflow

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}`.
URI parameters: `dataflowId` (path, required, string uuid) — the dataflow ID; `groupId` (path, required, string uuid) — the workspace ID.
Response `200 OK` with no response body — confirms the delete has no content payload beyond the status.
Sample request shows both `groupId` and `dataflowId` supplied in the path, confirming the deletion targets exactly one dataflow within one workspace.
