---
plane: Fabric
spotultra_id: "392"
operation_id: Items_ListKQLDatabases
capability: kql/kql-database/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 392 — Items_ListKQLDatabases

## Operation

GET `/v1/workspaces/{workspaceId}/kqlDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of KQL databases that exist in a specified workspace. Given a workspace ID, it enumerates every KQL database item in that workspace (or, by default, in that workspace and all of its nested folders) rather than returning a single item's details.

By default the listing recurses through nested folders inside the workspace; the `recursive` parameter can be set to false to list only the items directly in a single folder, and `rootFolderId` narrows the listing to a specific folder rather than the workspace root. The operation supports pagination, so large workspaces with many KQL databases are returned across multiple pages using a continuation token.

## What it returns or changes

The response is a `KQLDatabases` object whose `value` array holds one entry per KQL database, each with its `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, applied `tags`, `defaultIdentity`, `sensitivityLabel`, and a `properties` block giving the parent eventhouse item ID, the query service URI, the ingestion service URI, and the database type (ReadWrite or Shortcut). When more results remain, the response includes a `continuationToken` and `continuationUri` to fetch the next page. This is a read operation; it changes no tenant state.

The optional `recursive` and `rootFolderId` query parameters change which items are included in the listing; `continuationToken` is used to retrieve a subsequent page of results.

## Who can call it and at what scope

Results are scoped to the workspace the caller specifies, not tenant-wide: the caller must hold at least a *viewer* workspace role on that workspace to see its KQL databases. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The operation supports pagination via a continuation token for workspaces with many KQL databases. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The `InvalidItemType` error code can be returned as a common error condition.
