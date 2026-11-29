---
plane: Fabric
spotultra_id: "354"
operation_id: OneLakeDataAccessSecurity_ListDataAccessRoles
capability: user-access/item-data-access-roles/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 354 — OneLakeDataAccessSecurity_ListDataAccessRoles

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of OneLake data access roles currently defined on one specific Fabric item inside one specific workspace, identified by the `workspaceId` and `itemId` path segments. A data access role is a named, policy-based set of permission rules that determines which paths, tables, or columns in the item's OneLake data a set of members is permitted to read, and who those members are (Fabric item members and/or Microsoft Entra ID users, groups, service principals, or managed identities).

The call is read-only: it reports the roles exactly as they currently exist, including each role's decision rules and any row- or column-level constraints attached to them, without creating, changing, or removing anything. Because an item can have many roles, the result is returned as a paginated collection that can be retrieved page by page using an optional continuation token.

## What it returns or changes

Each returned role carries its `id`, `name`, `kind` (currently only `Policy`), the array of `decisionRules` that make up its permissions (each with an `effect`, `permission` scopes for `Path` and `Action`, and optional row/column `constraints`), an `eTag` for concurrency control, and `members` (the Fabric item members and Microsoft Entra ID members granted the role). The optional `continuationToken` query parameter fetches the next page when more roles remain; the response likewise carries `continuationToken`/`continuationUri` only while more pages exist. Nothing in the tenant is changed by this call.

## Who can call it and at what scope

Results are scoped strictly to the one Fabric item and one workspace named in the path — this call never returns data access roles belonging to any other item or workspace. The spec's record for this operation states no specific workspace-role permission requirement; it requires the caller to hold the `OneLake.Read.All` or `OneLake.ReadWrite.All` delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

This API is part of a Preview release, provided for evaluation and development purposes only, and is not recommended for production use. Beyond the standard rate limit — the service can return 429 Too Many Requests with a `Retry-After` header — no further limitations are stated.
