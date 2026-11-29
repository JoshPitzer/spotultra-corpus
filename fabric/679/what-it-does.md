---
plane: Fabric
spotultra_id: "679"
operation_id: Items_UpdatePaginatedReportDefinition
capability: reports/paginated-reports/update-paginated-report-definition
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 679 — Items_UpdatePaginatedReportDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation replaces the RDL definition of an existing paginated report. For a standard RDL
update, send `definition.parts` with the RDL as an `InlineBase64` part and leave the optional
`definition.format` out: the published schema's only value for it, `PaginatedReportDefinition`,
has been refused by Fabric on this operation with HTTP 400 `InvalidDefinitionFormat`. It supports
long-running operations. Use Fabric 376 (Move Item) to change an existing report's folder
within its workspace.

## What it returns or changes

On synchronous success (200) the response carries no body. On an accepted asynchronous request
(202) the response carries `Location`, `x-ms-operation-id`, and `Retry-After` tracking headers.

## Who can call it and at what scope

The request is scoped to one workspace and one paginated report within it; the caller must have
contributor-level or higher permission on the paginated report. Both user identities and service
principal or managed identities are supported.

## Limitations

This replaces the entire definition; it does not merge or patch individual RDL parts. The
published schema makes `definition.format` optional and lists `PaginatedReportDefinition` as its
only value. Fabric has answered 400 `InvalidDefinitionFormat` to that value here; with only the
format left out, the same requests were refused for their RDL content instead, so leave the
member out. An update with the member omitted has not yet been seen to succeed. The
service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
