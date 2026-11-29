---
plane: Fabric
spotultra_id: "356"
operation_id: OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles
capability: user-access/item-data-access-roles/create-or-update
method: PUT
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 356 — OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles

## Operation

PUT `/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation replaces the entire set of OneLake data access roles defined on one specific Fabric item with the array of role definitions supplied in the request body. The request body's `value` array is treated as the complete, authoritative set of roles for the item: the call creates, updates, or deletes roles as needed so that the item's roles end up matching exactly what was submitted, rather than only adding or changing the roles that were named. A data access role controls which folders and tables inside the item its members may read or write; it does not give anyone access to the item itself, which comes from a workspace role or from sharing the item in the portal.

Each submitted role carries its decision rules (permission scopes over `Path` and `Action`, with optional row/column constraints) and its members (Fabric item members and/or Microsoft Entra ID users, groups, service principals, or managed identities). An optional `dryRun` query parameter lets the caller validate what the call would do without actually changing any roles.

## What it returns or changes

On success the response returns status 200 with an `Etag` header for the item's role set; no response body is defined. The tenant-state change replaces every data access role on the named item with the submitted set — any role not included in the payload is removed, any role included that did not previously exist is created, and any role included that already existed is updated to match the submitted definition. `If-Match`/`If-None-Match` headers make the replacement conditional on the item's current ETag.

## Who can call it and at what scope

The change is scoped to the one Fabric item and one workspace named in the path — it never affects roles on any other item or workspace. The spec's record for this operation states no specific workspace-role permission requirement; it requires the caller to hold the `OneLake.ReadWrite.All` delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

The service can return 429 Too Many Requests with a `Retry-After` header. Because the submitted set replaces the item's entire role collection, any existing role left out of the payload is removed.
