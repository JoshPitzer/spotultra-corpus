---
plane: Fabric
spotultra_id: "556"
operation_id: Items_UpdatePaginatedReport
capability: reports/paginated-reports/update
method: PATCH
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 556 — Items_UpdatePaginatedReport

## Operation

PATCH `/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the metadata of one specific paginated report (a Power BI paginated/RDL report managed as a Fabric item) identified by its workspace ID and paginated report ID. It changes only the item's own display name and/or description; it does not touch the report's underlying content, data sources, or any other paginated report in the workspace.

The caller supplies a request body containing the fields to change. A name left out stays as it is, but a description left out is emptied: to rename a report and keep its description, send the current description with the new name. On success, the operation returns the paginated report's updated representation.

## What it returns or changes

This is a write: it changes the specified paginated report's `displayName` and/or `description` in the tenant. The request body accepts `displayName` (must follow the naming rules for the item type) and `description` (maximum 256 characters). On success it returns the updated `PaginatedReport` object, including `id`, `displayName`, `description`, `type`, and `workspaceId`.

## Who can call it and at what scope

The change is scoped to the single paginated report identified in the request path — it does not affect any other item in the workspace. The caller must have read and write permissions for that specific paginated report, and the request must carry the `PaginatedReport.ReadWrite.All` or `Item.ReadWrite.All` delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying. A request against a report that doesn't exist returns the `ItemNotFound` error; a malformed update returns `InvalidRequest`. No preview/beta flag or plan restriction is stated in the spec or documentation.
