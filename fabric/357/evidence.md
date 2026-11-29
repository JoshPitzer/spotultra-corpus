---
plane: Fabric
spotultra_id: "357"
operation_id: OneLakeDataAccessSecurity_DeleteDataAccessRole
capability: user-access/item-data-access-roles/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 357 — OneLakeDataAccessSecurity_DeleteDataAccessRole

## Spec source

`tools/sources/authoring/user-access/actions/item-data-access-roles.json` — the operation located by `"x-spotultra-spotultra-id": "357"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/item-data-access-roles.json` (spec record)

Deletes a single data access role. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["delete"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["delete"].description`)
"When calling this API, callers must specify `true` as the value for the query parameter `preview`." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["delete"].description`)
Permissions: The caller must have *member* or higher role on the workspace. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["delete"].description`)
Required Delegated Scopes: OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-data-access-security/delete-data-access-role

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}`.
URI parameters: `workspaceId` (path, required, uuid); `itemId` (path, required, uuid) identifies the item that holds the role; `roleName` (path, required, string) names the role being deleted.
Responses: 200 OK with no response body defined.
Error codes: ItemNotFound; RoleNotFound (the specified role was not found); 429 Too Many Requests with `Retry-After`.
`DELETE /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}` deletes the named role from the item and returns status 200 with no body.
