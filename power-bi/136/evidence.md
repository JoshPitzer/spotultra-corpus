---
plane: PowerBI
spotultra_id: "136"
operation_id: Groups_UpdateGroup
capability: workspaces-folders/workspaces/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 136 — Groups_UpdateGroup

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "136"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspaces.json` (spec record)

Updates a specified workspace. (`paths["/v1.0/myorg/groups/{groupId}"]["patch"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}"]["patch"].description`)
Required Scope: Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}"]["patch"].description`)
Limitations: for Shared capacities, only the name can be updated; for Premium capacities, only the name and defaultDatasetStorageFormat can be updated; the name must be unique inside an organization. (`paths["/v1.0/myorg/groups/{groupId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/groups/update-group

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/groups/{groupId}`.
URI parameter: `groupId` (path, required, string uuid) — the workspace ID.
Request body: `name` (string) — the group name. `defaultDatasetStorageFormat` (DefaultDatasetStorageFormat: `Small` or `Large`) — the default dataset storage format in the group.
Response: 200 OK, with no response body documented.
In the sample, the `PATCH /v1.0/myorg/groups/{groupId}` request body sets both optional string members, `name` and `defaultDatasetStorageFormat`, and the response is a bare 200 status code without a body.
