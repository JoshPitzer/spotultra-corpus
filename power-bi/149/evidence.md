---
plane: PowerBI
spotultra_id: "149"
operation_id: Dataflows_GetDataflows
capability: dataflows/dataflows/list
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 149 — Dataflows_GetDataflows

## Spec source

`tools/sources/authoring/dataflows/actions/dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "149"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflows.json` (spec record)

Returns a list of all dataflows from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/dataflows"]["get"].summary`)
Permissions: this API call can be called by a service principal profile. For more information see Service principal profiles in Power BI Embedded. (`paths["/v1.0/myorg/groups/{groupId}/dataflows"]["get"].description`)
Required Scope: Dataflow.ReadWrite.All or Dataflow.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/dataflows"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/get-dataflows

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/dataflows`.
URI parameter: `groupId` (path, required, string uuid) — the workspace ID.
Response `200 OK` returns `Dataflows`, an OData response wrapper with `@odata.context` and a `value` array of `Dataflow` objects.
Sample response shows a `value` array with dataflow entries carrying `objectId`, `name`, `description`, and `modelUrl` — confirming the response is a list of dataflow metadata, not a single item.
Each `Dataflow` may carry `objectId`, `name`, `description`, `modelUrl`, `configuredBy`, and `users` (noted as an empty value being phased out in favor of the Get Dataflow Users as Admin call or PostWorkspaceInfo with `getArtifactUser`).
