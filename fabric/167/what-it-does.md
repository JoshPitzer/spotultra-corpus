---
plane: Fabric
spotultra_id: "167"
operation_id: Items_ListCopyJobs
capability: data-factory/copy-job/list
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 167 — Items_ListCopyJobs

## Operation

GET `/v1/workspaces/{workspaceId}/copyJobs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of CopyJob items that exist in a specified Fabric workspace. A CopyJob is a Data Factory item type used to move data between sources and destinations. By default the listing walks the workspace's folder tree and returns every CopyJob it contains, in the workspace itself and in every nested folder beneath it.

The listing can be narrowed with optional parameters: `recursive` controls whether nested folders are included (true, the default) or only the top-level folder is scanned (false), and `rootFolderId` restricts the scan to a specific folder instead of the whole workspace. The operation supports pagination, so a workspace with many CopyJobs can be walked page by page using a continuation token rather than returned all at once.

This is a read-only discovery operation. It does not create, modify, or delete any CopyJob; it only reports which ones currently exist and their basic properties.

## What it returns or changes

The response is a `CopyJobs` object whose `value` array holds one entry per CopyJob found. Each entry is a `CopyJob` item record with fields such as `id`, `displayName`, `description`, `type` (`CopyJob`), `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. When more results remain, the response also includes a `continuationToken` and `continuationUri` for retrieving the next page; these are omitted once the last page has been returned. No tenant state is changed by calling this operation.

## Who can call it and at what scope

Results are caller-scoped to the single workspace identified by `workspaceId` — the operation never returns CopyJobs from any other workspace or tenant-wide. The caller must hold at least a *viewer* workspace role on that workspace. The required delegated scopes are `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

This API supports pagination via `continuationToken`. A 429 response indicates the service rate limit was exceeded, with a `Retry-After` header stating how long to wait before retrying. The documented error code `InvalidItemType` covers an invalid item type. No preview/beta flag or Fabric capacity/plan restriction is stated for this operation.
