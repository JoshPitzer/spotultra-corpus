---
plane: PowerBI
spotultra_id: "134"
operation_id: Groups_DeleteGroup
capability: workspaces-folders/workspaces/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 134 — Groups_DeleteGroup

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspaces.json` — the operation located by `"x-spotultra-spotultra-id": "134"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspaces.json` (spec record)

Deletes the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}"]["delete"].summary`)
Permissions: this API call can be called by a service principal profile. For more information, see Service principal profiles in Power BI Embedded. (`paths["/v1.0/myorg/groups/{groupId}"]["delete"].description`)
Required Scope: Workspace.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/groups/delete-group

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}`.
URI parameter: `groupId` (path, required, string uuid) — the workspace ID.
Responses: `200 OK`.
