---
plane: Fabric
spotultra_id: "555"
operation_id: Items_ListPaginatedReports
capability: reports/paginated-reports/list
method: GET
path: /v1/workspaces/{workspaceId}/paginatedReports
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 555 — Items_ListPaginatedReports

## Operation

GET `/v1/workspaces/{workspaceId}/paginatedReports` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of paginated reports (Power BI paginated/RDL reports treated as Fabric items) that exist in a specified Fabric workspace. Given a workspace ID, it enumerates every paginated report item in that workspace, rather than returning any single report's own properties.

By default it walks the workspace's folder structure recursively, returning paginated reports in the workspace and in every nested folder beneath it. The caller can narrow this to a single folder (non-recursive) with the `recursive` parameter, or scope the listing to a specific starting folder with `rootFolderId` instead of the workspace root. The API supports pagination, returning a continuation token or URI when more results remain.

## What it returns or changes

On success, it returns a `PaginatedReports` object whose `value` array holds one entry per paginated report, each carrying the shared Fabric item fields: `id`, `displayName`, `description`, `type` (`PaginatedReport`), `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. When more results exist, the response also carries `continuationToken` and `continuationUri` for retrieving the next page. This is a read operation: nothing in the workspace changes as a result of calling it. The optional `recursive` parameter (default `true`) controls whether nested-folder items are included; `rootFolderId` filters the listing to one folder instead of the whole workspace; `continuationToken` retrieves a subsequent page of results.

## Who can call it and at what scope

Results are scoped to the single workspace named in the request path — this operation does not list paginated reports tenant-wide or across workspaces. The caller must hold at least the *viewer* workspace role on that workspace, and the request must carry the `Workspace.Read.All` or `Workspace.ReadWrite.All` delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying. Results are paginated via `continuationToken`/`continuationUri` rather than returned all at once for large workspaces. No preview/beta flag or plan restriction is stated in the spec or documentation.
