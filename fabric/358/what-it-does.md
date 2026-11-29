---
plane: Fabric
spotultra_id: "358"
operation_id: OneLakeDataAccessSecurity_GetDataAccessRole
capability: user-access/item-data-access-roles/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 358 — OneLakeDataAccessSecurity_GetDataAccessRole

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full details of one OneLake data access role, identified by its name, on one specific Fabric item within one workspace. The `roleName` is supplied as a path segment, so the caller must already know the exact name of the role they want to inspect. The returned role includes its decision rules — the permission scopes over `Path` and `Action`, plus any row- or column-level constraints — and its members, both Fabric item members and Microsoft Entra ID users, groups, service principals, or managed identities that have been granted the role.

This is a read-only lookup of a single, already-named role: it does not enumerate the roles that exist on the item, and it changes nothing.

## What it returns or changes

The response body carries the role's `name`, `kind` (currently only `Policy`), the array of `decisionRules`, and `members`, along with an `ETag` header identifying the current version of the role for concurrency control. Nothing in the tenant is changed by this call.

## Who can call it and at what scope

Results are scoped to the one named role on the one Fabric item and one workspace named in the path — it never returns information about roles on any other item or workspace. The spec states the caller must have *member* or higher role on the workspace, and must hold the `OneLake.Read.All` or `OneLake.ReadWrite.All` delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

The specification states that callers must specify `true` as the value for the query parameter `preview` when calling this API. The service can return 429 Too Many Requests with a `Retry-After` header; a `RoleNotFound` error occurs if no role with the given name exists on the item.
