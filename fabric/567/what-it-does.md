---
plane: Fabric
spotultra_id: "567"
operation_id: Items_ListReports
capability: reports/reports/list
method: GET
path: /v1/workspaces/{workspaceId}/reports
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 567 — Items_ListReports

## Operation

GET `/v1/workspaces/{workspaceId}/reports` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of the report items that exist inside a specified Fabric workspace. The caller identifies the workspace by its ID, and the service returns the reports found there, each described by its basic item properties rather than its full report definition.

By default the listing is recursive: it includes reports in the workspace's nested folders as well as the workspace root, unless the caller sets `recursive` to false to restrict results to a single folder level. The caller can also narrow the listing to a specific folder by supplying `rootFolderId`; if omitted, the workspace itself is treated as the root. Because a workspace can contain more reports than fit in one response, this API supports pagination through a `continuationToken` query parameter and a `continuationUri`/`continuationToken` pair returned in the response body.

## What it returns or changes

This is a read-only operation; it changes no tenant state. On success (200 OK) it returns a `Reports` object containing a `value` array of `Report` items. Each report entry carries properties such as `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. When more results remain, the response also includes a `continuationToken` and `continuationUri` for retrieving the next page.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId`; the operation does not return reports from any other workspace. The caller must hold a *viewer* workspace role on that workspace. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

This API supports pagination via `continuationToken`; there is no numeric rate limit stated beyond the general 429 `Retry-After` behavior. A 429 response includes a `Retry-After` header. The documented error condition is `InvalidItemType` (invalid item type).
