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

Replaces a paginated report's RDL definition. Send the Base64-encoded RDL in
`definition.parts` with payloadType `InlineBase64`. Omit `definition.format`. To change the
report's folder, use `fabric/376`. For a Fabric warehouse or SQL
analytics endpoint, set the RDL `DataProvider` to `SQLAZURE`.

## What it returns or changes

On synchronous success (200) the response carries no body. On an accepted asynchronous request
(202) the response carries `Location`, `x-ms-operation-id`, and `Retry-After` tracking headers.

## Who can call it and at what scope

The request is scoped to one workspace and one paginated report within it; the caller must have
contributor-level or higher permission on the paginated report. Both user identities and service
principal or managed identities are supported.

## Limitations

This replaces the entire definition; it does not merge or patch individual RDL parts. It also sets
the report's data sources to what the RDL says: a source changed with `power-bi/205` or
`power-bi/278` moves back unless the RDL carries the new one. A `.platform` part takes effect only
with `updateMetadata` `true`, and the RDL file then carries the name that `.platform` gives. The
published schema makes `definition.format` optional and lists `PaginatedReportDefinition` as its
only value. Fabric has answered 400 `InvalidDefinitionFormat` to that value here; with only the
format left out, the same requests were refused for their RDL content instead, so leave the
member out. Updates with the member omitted succeeded. The
service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
