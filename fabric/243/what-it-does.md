---
plane: Fabric
spotultra_id: "243"
operation_id: Items_ListEnvironments
capability: spark/environment/list
method: GET
path: /v1/workspaces/{workspaceId}/environments
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 243 — Items_ListEnvironments

## Operation

GET `/v1/workspaces/{workspaceId}/environments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of Environment items that exist in a specified workspace. Given a workspace ID, it enumerates every environment the caller can see in that workspace, along with each one's item-level properties and its current publish state.

By default the listing is recursive: it includes environments in the workspace's nested folders as well as the workspace root, though this can be narrowed with the `recursive` parameter to only the folder level, or scoped to a specific folder using `rootFolderId`. The operation supports pagination through a `continuationToken`, so large workspaces with many environments can be retrieved a page at a time.

## What it returns or changes

The response is an `Environments` object containing a `value` array of `Environment` items. Each entry includes `id`, `displayName`, `description`, `type` (always `Environment` here), `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and a `properties.publishDetails` block describing the environment's publish state (`Waiting`, `Running`, `Cancelling`, `Cancelled`, `Failed`, or `Success`), target version, start/end times, and per-component (Spark libraries, Spark settings) publish status. When more results remain, a `continuationToken` and `continuationUri` are included for retrieving the next page. This is a read operation: it does not change any tenant state.

## Who can call it and at what scope

Results are scoped to the specified workspace only, not tenant-wide. The caller must have a *viewer* workspace role on that workspace. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API supports pagination via `continuationToken` for large result sets. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The common error code `InvalidItemType` can be returned. No other rate limits, preview/beta flags, or plan restrictions are stated.
