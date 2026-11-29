---
plane: Fabric
spotultra_id: "628"
operation_id: Items_ListSQLEndpoints
capability: sql/sql-endpoint/list
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 628 — Items_ListSQLEndpoints

## Operation

GET `/v1/workspaces/{workspaceId}/sqlEndpoints` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the SQL endpoints that exist in a given Fabric workspace. It is workspace-scoped: given a workspace ID, it enumerates every SQL endpoint item in that workspace (or in a specific folder within it), rather than returning any single endpoint's details or its connection string.

By default the listing walks the workspace's folder and its nested folders; the `recursive` query parameter can be set to `false` to list only the items directly in a target folder, and `rootFolderId` narrows the listing to a specific folder rather than the whole workspace. The operation supports pagination for workspaces with a large number of SQL endpoints.

## What it returns or changes

The response is a `SQLEndpoints` object with a `value` array of `SQLEndpoint` entries. Each entry includes the item's `id`, `displayName`, `description`, `type` (`SQLEndpoint`), `workspaceId`, and, when applicable, `sensitivityLabel`, `tags`, `defaultIdentity`, and `folderId`. When more results remain, a `continuationToken` and `continuationUri` are included for retrieving the next page. This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId`; the operation does not enumerate SQL endpoints across other workspaces. The caller must have a *viewer* workspace role or higher. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user (yes) and service principal or managed identity (no, per the documentation).

## Limitations

Supports pagination via `continuationToken`. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The common error `InvalidItemType` is returned for an invalid item type. No other rate limits, preview flags, or plan restrictions are stated.
