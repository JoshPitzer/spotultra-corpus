---
plane: Fabric
spotultra_id: "396"
operation_id: Items_UpdateKQLDatabase
capability: kql/kql-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 396 — Items_UpdateKQLDatabase

## Operation

PATCH `/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the display name and/or description of a specific, already-identified KQL database. Given the workspace ID and the database's own ID, it applies a partial update to the item's metadata rather than any of the data or schema stored inside the database itself.

Only the display name and description can be changed through this operation; the database's connection URIs, database type, and underlying content are not affected by it.

## What it returns or changes

The request body may include `displayName` (containing only alphanumeric characters, underscores, periods, and hyphens) and/or `description` (up to 256 characters), both optional. Applying the update changes the KQL database's stored display name and/or description in the workspace. On success, the response returns the updated `KQLDatabase` object reflecting the new values.

## Who can call it and at what scope

The effect is scoped to the single specified item: the caller must have *read and write* permissions for that particular KQL database, not a tenant-wide permission. The required delegated scopes are KQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header. Possible error conditions include the requested item not being found and the update request being invalid.
