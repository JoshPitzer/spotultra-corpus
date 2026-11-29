---
plane: Fabric
spotultra_id: "357"
operation_id: OneLakeDataAccessSecurity_DeleteDataAccessRole
capability: user-access/item-data-access-roles/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 357 — OneLakeDataAccessSecurity_DeleteDataAccessRole

## Operation

DELETE `/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently removes one specific OneLake data access role, identified by name, from one specific Fabric item within one workspace. The `roleName` is supplied as a path segment, so the caller must already know the exact name of the role to be deleted. Once deleted, the role's decision rules and members no longer grant any access, and any user or group who relied solely on that role for access to the item's OneLake data loses that access.

Only the single named role is affected; every other data access role on the item is left exactly as it was.

## What it returns or changes

On success the call returns status 200 with no response body. The tenant-state change is the removal of the one named role from the one named item — its decision rules, constraints, and member assignments are all deleted along with it. No other roles on the item are changed.

## Who can call it and at what scope

The change is scoped to the one Fabric item and one workspace named in the path — it never removes roles from any other item or workspace. The spec states the caller must have *member* or higher role on the workspace, and must hold the `OneLake.ReadWrite.All` delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

This API is part of a Preview release, provided for evaluation and development purposes only, and is not recommended for production use. The documentation states that callers must specify `true` as the value for the query parameter `preview` when calling this API. The service can return 429 Too Many Requests with a `Retry-After` header; a `RoleNotFound` error occurs if no role with the given name exists on the item. The deletion is permanent — no restore mechanism is stated.
