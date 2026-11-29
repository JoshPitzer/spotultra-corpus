---
plane: PowerBI
spotultra_id: "158"
operation_id: Dataflows_GetUpstreamDataflowsInGroup
capability: dataflows/dataflow-sub-resources/get-upstream-dataflows
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 158 — Dataflows_GetUpstreamDataflowsInGroup

## Spec source

`tools/sources/authoring/dataflows/actions/dataflow-sub-resources.json` — the operation located by `"x-spotultra-spotultra-id": "158"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflow-sub-resources.json` (spec record)

"Returns a list of upstream dataflows for the specified dataflow." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows"]["get"].summary`)
Permissions: "This API call can be called by a service principal profile." (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows"]["get"].description`)
Required Scope: "Dataflow.ReadWrite.All or Dataflow.Read.All" (`paths["/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows"]["get"].description`)
`DependentDataflows` fields: `@odata.context` (string); `value` (array of `DependentDataflow`) — "The dependent dataflows" (`definitions["DependentDataflows"].properties.value.description`).
`DependentDataflow` fields: `groupId` (string) — "The target group ID" (`definitions["DependentDataflow"].properties.groupId.description`); `targetDataflowId` (string) — "The target dataflow ID" (`definitions["DependentDataflow"].properties.targetDataflowId.description`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/get-upstream-dataflows-in-group

URI parameters: `groupId` (path, required, string uuid) — the workspace ID; `dataflowId` (path, required, string uuid) — the dataflow ID.
Response: `200 OK` returns a `DependentDataflows` object.
No rate limit, pagination, or preview/beta notes are stated on the page.
