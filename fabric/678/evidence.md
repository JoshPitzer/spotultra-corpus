---
plane: Fabric
spotultra_id: "678"
operation_id: Items_GetPaginatedReportDefinition
capability: reports/paginated-reports/get-paginated-report-definition
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---
# Fabric 678 — Items_GetPaginatedReportDefinition

## Spec source

`tools/sources/authoring/reports/actions/paginated-reports.json` — the operation located by `"x-spotultra-spotultra-id": "678"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `paginatedReport/swagger.json`, path
key `/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/getDefinition`, operation
`Items_GetPaginatedReportDefinition`.

"Returns the specified paginated report public definition."

"This API supports [long running operations
(LRO)](/rest/api/fabric/articles/long-running-operation)."

## Application-owned decisions

This is a POST that performs no state mutation — the pinned source returns the item's definition
without changing tenant state — so it
carries `x-spotultra-effect: read` and derived `effect: read`.

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
