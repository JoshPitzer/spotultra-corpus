---
plane: PowerBI
spotultra_id: "32"
operation_id: Dataflows_GetDataflowsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dataflows
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dataflows
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 32 — Dataflows_GetDataflowsInGroupAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` — the operation located by `"x-spotultra-spotultra-id": "32"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-group-contents.json` (spec record)

"Returns a list of dataflows from the specified workspace." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows"]["get"].summary`)
Permissions: "The user must be a Fabric administrator or authenticate using a service principal." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows"]["get"].description`) "Delegated permissions are supported." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows"]["get"].description`)
"When running under service prinicipal authentication, an app must not have any admin-consent required premissions for Power BI set on it in the Azure portal." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows"]["get"].description`)
Required Scope: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows"]["get"].description`) — "Relevant only when authenticating via a standard delegated admin access token. Must not be present when authentication via a service principal is used." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows"]["get"].description`)
Limitations: "Maximum 200 requests per hour." (`paths["/v1.0/myorg/admin/groups/{groupId}/dataflows"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/dataflows-get-dataflows-in-group-as-admin

Request: `GET https://api.powerbi.com/v1.0/myorg/admin/groups/{groupId}/dataflows`, with optional `$filter`, `$top`, `$skip` query parameters.
Response schema `Dataflows` wraps a `value` array of `Dataflow` objects, each carrying fields such as `objectId`, `name`, `description`, `modelUrl` (a URL to the dataflow definition file, model.json), and `configuredBy`.
The `users` property on the dataflow object is documented as "(Empty value)" and slated for removal; the documentation points instead to the dedicated Get Dataflow Users as Admin call for that information.
