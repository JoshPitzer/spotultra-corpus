---
plane: PowerBI
spotultra_id: "33"
operation_id: Dataflows_GetUpstreamDataflowsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/upstream-dataflows
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 33 — Dataflows_GetUpstreamDataflowsInGroupAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` — the operation located by `"x-spotultra-spotultra-id": "33"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` (spec record)

"Returns a list of upstream dataflows for the specified dataflow." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows"]["get"].summary`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows"]["get"].description`)
"When running under service prinicipal authentication, an app must not have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/dataflows-get-upstream-dataflows-in-group-as-admin

Request: `GET https://api.powerbi.com/v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows` — both `groupId` (workspace ID) and `dataflowId` (dataflow ID) are required path parameters.
Response schema `DependentDataflows` wraps a `value` array of `DependentDataflow` objects, each carrying `targetDataflowId` (the target dataflow ID) and `groupId` (the target group ID), both optional strings in the contract. The sample response lists the requested dataflow's own ID among the returned `targetDataflowId` values, next to the ID of a different, upstream dataflow.
