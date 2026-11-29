---
plane: Fabric
spotultra_id: "591"
operation_id: Items_GetSnowflakeDatabase
capability: databases/snowflake-database/get
method: GET
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 591 — Items_GetSnowflakeDatabase

## Operation

GET `/v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific Snowflake Database item, identified by its ID within a workspace. It is the way to fetch full details for a single already-known item rather than browsing or listing every item in the workspace.

## What it returns or changes

The response is a `SnowflakeDatabase` object with the item's id, display name, description, item type, workspace ID, folder ID, tags, default identity, and sensitivity label, plus Snowflake-specific properties: the Snowflake database name, the connection ID, the OneLake tables path, the OneLake volume path, the default schema, and the SQL endpoint's connection string, ID, and provisioning status. This is a read-only operation; it changes nothing in the tenant.

## Who can call it and at what scope

Results are scoped to the single specified item — caller-scoped, not tenant-wide. The caller must have read permissions for the Snowflake database being retrieved. The required delegated scope is Item.Read.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 Too Many Requests with a `Retry-After` header when exceeded. The target item must exist (ItemNotFound is a common error code otherwise). No preview/beta or plan restrictions are stated.
