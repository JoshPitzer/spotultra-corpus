---
plane: Fabric
spotultra_id: "678"
operation_id: Items_GetPaginatedReportDefinition
capability: reports/paginated-reports/get-paginated-report-definition
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 678 — Items_GetPaginatedReportDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the public definition of a paginated report: the underlying RDL (Report
Definition Language) file content and its parts. This is a non-mutating POST read — it changes
no tenant state — and supports long-running operations, since assembling the definition parts
can take time for larger reports.

## What it returns or changes

On synchronous success (200) the response body is a `PaginatedReportDefinitionResponse` carrying
the definition's parts (each an encoded payload with a path and payload type). On an accepted
asynchronous request (202) the response carries tracking headers instead.

## Who can call it and at what scope

The request is scoped to one workspace and one paginated report within it. Both user identities
and service principal or managed identities are supported.

## Limitations

The caller must have read permission on the paginated report. The service enforces a rate limit;
when exceeded, it returns HTTP 429 with a `Retry-After` header. The RDL returned keeps the data
source it was sent with: a source changed since with `power-bi/205` or `power-bi/278` is not in it,
and sending the RDL back with `fabric/679` restores the old one.
