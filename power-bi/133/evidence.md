---
plane: PowerBI
spotultra_id: "133"
operation_id: Groups_CreateGroup
capability: workspaces-folders/workspaces/create
method: POST
path: /v1.0/myorg/groups
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 133 — Groups_CreateGroup

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "133"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspaces.json` (spec record)

Creates a new workspace. (`paths["/v1.0/myorg/groups"]["post"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups"]["post"].description`)
Required Scope: Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/groups/create-group

Permissions: service principals must have permission granted by Fabric administrator to create workspaces, connections, and deployment pipelines.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups`, with an optional `workspaceV2` query parameter.
URI parameter: `workspaceV2` (query, optional, boolean) — a preview feature; whether to create a workspace, the only supported value is `true`.
Request body: `name` (required, string) — the name of the newly created group.
Response: `200 OK` returns a `Group` object.
The `Group` object returned includes `id` (the workspace ID), `name`, `isReadOnly`, `isOnDedicatedCapacity`, `capacityId`, `dataflowStorageId`, `defaultDatasetStorageFormat` (returned only when `isOnDedicatedCapacity` is true), and `logAnalyticsWorkspace` (returned only when retrieving a single group).
Sample responses, for the `workspaceV2=true` preview variant and the non-preview variant alike, are a `200 OK` body carrying the new group's `id` (uuid string), `name` (string) and `isOnDedicatedCapacity` (boolean), the non-preview one also `isReadOnly` (boolean); the documented samples nest that object in a `value` array, whereas the operation contract's 200 response root is the `Group` object itself, with no `value` array.
