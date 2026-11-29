---
plane: Fabric
spotultra_id: "590"
operation_id: Items_DeleteSnowflakeDatabase
capability: databases/snowflake-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 590 — Items_DeleteSnowflakeDatabase

## Operation

DELETE `/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes the specified Snowflake Database item from a Fabric workspace. It targets exactly one item, identified by its ID, and removes it from the workspace. By default the item is soft-deleted if the item type supports soft deletion; the caller can instead request a hard delete, which permanently removes the item with no possibility of recovery.

## What it returns or changes

The item identified by `snowflakeDatabaseId` is removed from the workspace. A successful call returns 200 OK with no response body. The optional `hardDelete` query parameter determines the nature of the deletion: `true` performs a permanent, unrecoverable deletion; `false` or omitting the parameter performs a soft delete where the item type supports it.

## Who can call it and at what scope

This is a write that changes state scoped to the single specified item within its workspace — it is caller-scoped, not tenant-wide. The caller must have write permissions for the Snowflake database being deleted. The required delegated scope is Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 Too Many Requests with a `Retry-After` header when exceeded. The target item must exist (ItemNotFound is a common error code otherwise). No preview/beta or plan restrictions are stated.
