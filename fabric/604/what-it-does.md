---
plane: Fabric
spotultra_id: "604"
operation_id: Items_ListSparkJobDefinitions
capability: spark/spark-job-definition/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 604 — Items_ListSparkJobDefinitions

## Operation

GET `/v1/workspaces/{workspaceId}/sparkJobDefinitions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the spark job definitions that exist in a given Fabric workspace. It is a workspace-scoped listing: given a workspace ID, it enumerates every spark job definition item in that workspace (or in a specific folder within it), rather than returning any single item's details.

By default the listing walks the workspace's folder and its nested folders; the `recursive` query parameter can be set to `false` to list only the items directly in a target folder, and `rootFolderId` narrows the listing to a specific folder rather than the whole workspace. The operation supports pagination for workspaces with a large number of spark job definitions.

## What it returns or changes

The response is a `SparkJobDefinitions` object with a `value` array of `SparkJobDefinition` entries. Each entry includes the item's `id`, `displayName`, `description`, `type` (`SparkJobDefinition`), `workspaceId`, `properties.oneLakeRootPath` (the OneLake path to the item's root directory), and, when applicable, `sensitivityLabel`, `tags`, `defaultIdentity`, and `folderId`. When more results remain, a `continuationToken` and `continuationUri` are included for retrieving the next page. This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId`; the operation does not enumerate spark job definitions across other workspaces. The caller must have a *viewer* workspace role or higher. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Supports pagination via `continuationToken`. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The common error `InvalidItemType` is returned for an invalid item type. No other rate limits, preview flags, or plan restrictions are stated.
