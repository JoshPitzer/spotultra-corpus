---
plane: Fabric
spotultra_id: "592"
operation_id: Items_UpdateSnowflakeDatabase
capability: databases/snowflake-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 592 — Items_UpdateSnowflakeDatabase

## Operation

PATCH `/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the display name and/or description of an existing Snowflake Database item, identified by its ID within a workspace. It changes the item's descriptive metadata; it does not touch the underlying Snowflake connection, database name, schema, or definition content.

## What it returns or changes

On success, the item's `displayName` and/or `description` are changed to the values supplied in the request body; either field may be omitted to leave it unchanged. The response is the updated `SnowflakeDatabase` object, reflecting the new display name and description along with the item's unchanged properties (Snowflake database name, OneLake paths, SQL endpoint properties, default schema).

## Who can call it and at what scope

This is a write that changes state scoped to the single specified item within its workspace — it is caller-scoped, not tenant-wide. The caller must have read and write permissions for the Snowflake database being updated. The required delegated scope is Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 Too Many Requests with a `Retry-After` header when exceeded. The target item must exist (ItemNotFound is a common error code otherwise). No preview/beta or plan restrictions are stated.
