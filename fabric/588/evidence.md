---
plane: Fabric
spotultra_id: "588"
operation_id: Items_ListSnowflakeDatabases
capability: databases/snowflake-database/list
method: GET
path: /v1/workspaces/{workspaceId}/snowflakeDatabases
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 588 — Items_ListSnowflakeDatabases

## Spec source

`tools/sources/authoring/databases/actions/snowflake-database.json` — the operation located by `"x-spotultra-spotultra-id": "588"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/databases/actions/snowflake-database.json` (spec record)

Permissions: the caller must have a viewer workspace role. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/snowflakeDatabases"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/snowflakedatabase/items/list-snowflake-databases

Returns a list of SnowflakeDatabase items from the specified Fabric workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/snowflakeDatabases, with optional query parameters recursive, rootFolderId, continuationToken.
recursive: Lists items in a folder and its nested folders, or just a folder only. The default value is true.
rootFolderId: filters items based on a specific root folder; if not provided, the workspace is used as the root folder.
continuationToken: a token for retrieving the next page of results.
Response 200 OK returns a SnowflakeDatabases object containing a value array of SnowflakeDatabase items, plus continuationToken and continuationUri for paging.
429 Too Many Requests: the service rate limit was exceeded, with a Retry-After header.
Other status codes include the common error code InvalidItemType.
Sample response shows each item's id, displayName, description, type, workspaceId, sensitivityLabel, and properties (snowflakeDatabaseName, onelakeTablesPath, snowflakeVolumePath, sqlEndpointProperties, defaultSchema).

## Upstream change

The spec copy was brought to `snowflakeDatabase/swagger.json` paths["/workspaces/{workspaceId}/snowflakeDatabases"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
