---
plane: Fabric
spotultra_id: "677"
operation_id: Items_CreatePaginatedReport
capability: reports/paginated-reports/create-paginated-report
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: Not for a copy of an existing paginated report: use power-bi/202 for that (power-bi/276 for a report in My workspace).
---
# Fabric 677 — Items_CreatePaginatedReport

## Operation

POST `/v1/workspaces/{workspaceId}/paginatedReports` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a paginated report from an RDL definition. Send `displayName` and one
`definition.parts` entry: path `<displayName>.rdl`, the Base64-encoded RDL as payload,
payloadType `InlineBase64`. Omit `definition.format`. For a Fabric warehouse or SQL
analytics endpoint, set the RDL `DataProvider` to `SQLAZURE`.

The create contract accepts an optional `folderId` to specify a destination in the workspace.
Microsoft documents the workspace root as the default when the field is omitted.

## What it returns or changes

On synchronous success (201) the response body is the created `PaginatedReport` object. On an
accepted asynchronous request (202) the response carries `Location`, `x-ms-operation-id`, and
`Retry-After` headers for tracking the long-running operation rather than the item itself.

## Who can call it and at what scope

The request is scoped to one workspace; the caller must have contributor-level or higher
permission there. Both user identities and service principal or managed identities are
supported.

## Limitations

Leave `definition.format` out for this create. The schema keeps its published optional
`PaginatedReportDefinition` value, but the operation-specific service-refusal rule blocks
that value before dispatch. An otherwise identical valid RDL create succeeded with format
omitted; no alternative format string is advertised. The service enforces a rate limit and returns HTTP 429 with a `Retry-After` header
when that limit is exceeded.
