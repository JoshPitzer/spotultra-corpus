---
plane: Fabric
spotultra_id: "147"
operation_id: Items_ListAppBackends
capability: apps/app-backends/list
method: GET
path: /v1/workspaces/{workspaceId}/appBackends
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 147 — Items_ListAppBackends

## Operation

GET `/v1/workspaces/{workspaceId}/appBackends` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation lists every AppBackend item defined in a given workspace. AppBackend is a Fabric item type currently in preview; this call returns the set of AppBackend records that exist in the workspace named by the `workspaceId` path parameter.

By default the listing is recursive, covering AppBackends in the workspace and in all of its nested folders; setting the optional `recursive` parameter to `false` limits the results to items directly in a single folder. An optional `rootFolderId` parameter narrows the listing to a specific folder instead of the whole workspace. Because this operation supports pagination, a large workspace's AppBackends may come back across multiple pages, threaded together with a continuation token.

## What it returns or changes

Nothing is changed. The response is an `AppBackends` object containing a `value` array of `AppBackend` records — each with `id`, `displayName`, `description`, `type`, `workspaceId`, and (when set) `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. When more AppBackends remain beyond the current page, the response also includes a `continuationToken` and `continuationUri`; both are omitted once there are no more records.

## Who can call it and at what scope

The caller must hold at least a viewer role on the workspace. Results are scoped to the single workspace named in the `workspaceId` path parameter, not tenant-wide. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

The AppBackend item type is currently in preview. Results are paginated via `continuationToken`. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header indicating how many seconds to wait before retrying.
