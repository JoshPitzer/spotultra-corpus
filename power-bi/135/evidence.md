---
plane: PowerBI
spotultra_id: "135"
operation_id: Groups_GetGroup
capability: workspaces-folders/workspaces/get
method: GET
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 135 — Groups_GetGroup

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "135"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspaces.json` (spec record)

"Returns a specified workspace." (`paths["/v1.0/myorg/groups/{groupId}"]["get"].summary`)
Permissions: "This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded." (`paths["/v1.0/myorg/groups/{groupId}"]["get"].description`)
Required Scope: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1.0/myorg/groups/{groupId}"]["get"].description`)
Limitations: "User permissions for workspaces take time to get updated and may not be immediately available when using API calls. To refresh user permissions, use the Refresh User Permissions API call." (`paths["/v1.0/myorg/groups/{groupId}"]["get"].description`)
`groupId` (path, required, string uuid): "The workspace ID." (`paths["/v1.0/myorg/groups/{groupId}"]["get"].parameters[0].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/groups/get-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}`.
Responses: 200 OK returns a `Group` object.
`Group` fields: `id` (the workspace ID), `name` (the group name), `isReadOnly` (whether the group is read-only), `isOnDedicatedCapacity` (true when the workspace runs on dedicated capacity), `capacityId` (the capacity ID), `dataflowStorageId` (the Power BI dataflow storage account ID), `defaultDatasetStorageFormat` (Small or Large; present only if `isOnDedicatedCapacity` is `true`), and `logAnalyticsWorkspace` (the assigned Log Analytics workspace; included only in a response that fetches one group).
Sample request: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}` returns a 200 response with `id`, `isReadOnly`, `isOnDedicatedCapacity`, `capacityId`, `defaultDatasetStorageFormat`, and `name`.
