---
plane: Fabric
spotultra_id: "588"
operation_id: Items_ListSnowflakeDatabases
capability: databases/snowflake-database/list
method: GET
path: /v1/workspaces/{workspaceId}/snowflakeDatabases
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 588 — Items_ListSnowflakeDatabases

## Operation

GET `/v1/workspaces/{workspaceId}/snowflakeDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of Snowflake Database items from the specified Fabric workspace. A Snowflake Database is a Fabric item type that stores Iceberg tables created from a Snowflake account, so this call is how a caller enumerates every Snowflake Database item that currently exists in a given workspace, or in a specific folder within it.

By default the listing walks the workspace's entire folder tree, but the caller can narrow it to a single folder with the `rootFolderId` parameter and choose whether nested folders are included with the `recursive` parameter. Because the result set can be large, the API supports pagination: a response may include a `continuationToken` and `continuationUri` that the caller uses to fetch the next page of results.

## What it returns or changes

The response is a `SnowflakeDatabases` object holding a `value` array of `SnowflakeDatabase` items. Each item carries its id, display name, description, item type, workspace ID, folder ID, tags, default identity, and sensitivity label, along with Snowflake-specific properties: the Snowflake database name, the OneLake tables path, the OneLake volume path, the default schema, and the SQL endpoint's connection string, ID, and provisioning status. The `recursive` parameter changes whether items in nested folders appear in the list, and `rootFolderId` changes which folder subtree is scanned. This is a read-only operation; it changes nothing in the tenant.

## Who can call it and at what scope

Results are scoped to the specified workspace, not tenant-wide: the caller must hold at least a viewer workspace role on that workspace, and only items within that workspace (or the chosen folder subtree) are returned. The required delegated scope is Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The response is paginated; callers must follow `continuationToken` or `continuationUri` to retrieve additional pages. The service enforces a rate limit and returns 429 Too Many Requests with a `Retry-After` header when exceeded. No preview/beta or plan restrictions are stated.
