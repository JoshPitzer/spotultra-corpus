---
plane: PowerBI
spotultra_id: "132"
operation_id: Groups_GetGroups
capability: workspaces-folders/workspaces/list
method: GET
path: /v1.0/myorg/groups
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 132 — Groups_GetGroups

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "132"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspaces.json` (spec record)

Returns a list of workspaces the user has access to. (`paths["/v1.0/myorg/groups"]["get"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups"]["get"].description`)
Required Scope: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups"]["get"].description`)
Limitations: user permissions for workspaces take time to get updated and may not be immediately available when using API calls; to refresh user permissions, use the Refresh User Permissions API call. (`paths["/v1.0/myorg/groups"]["get"].description`)
`$top` — returns only the first n results. (`paths["/v1.0/myorg/groups"]["get"].parameters[1].description`)
`$skip` — skips the first n results. (`paths["/v1.0/myorg/groups"]["get"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/groups/get-groups

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups`, with optional parameters `$filter`, `$top`, `$skip`.
`$filter` — returns a subset of results based on an OData filter query parameter condition.
Response `Groups` object (the OData response wrapper) contains `@odata.context` and `value` (array of `Group`).
`Group` fields: `id` (the workspace ID), `name` (the group name), `isReadOnly`, `isOnDedicatedCapacity`, `capacityId`, `dataflowStorageId`, `defaultDatasetStorageFormat` (returned only when `isOnDedicatedCapacity` is true), `logAnalyticsWorkspace` (returned only when retrieving a single group).
200 OK response description: "OK".
