---
plane: Fabric
spotultra_id: "676"
operation_id: Items_GetPaginatedReport
capability: reports/paginated-reports/get-paginated-report
method: GET
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 676 — Items_GetPaginatedReport

## Operation

GET `/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of a single paginated report, identified by its ID, within
the specified workspace. It is a read-only lookup.

## What it returns or changes

The response body is a `PaginatedReport` object: `id`, `displayName`, `description`, `type`,
`workspaceId`, `folderId`, applied `tags`, `defaultIdentity`, and `sensitivityLabel`, mirroring
the same shape already captured for the existing list (fabric/555) and update (fabric/556)
operations on this same item type.

## Who can call it and at what scope

The request is scoped to one workspace and one paginated report within it. Both user identities
and service principal or managed identities are supported.

## Limitations

The caller must have viewer-level or higher permission on the paginated report. The service
enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
