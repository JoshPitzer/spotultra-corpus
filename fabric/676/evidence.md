---
plane: Fabric
spotultra_id: "676"
operation_id: Items_GetPaginatedReport
capability: reports/paginated-reports/get-paginated-report
method: GET
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---
# Fabric 676 — Items_GetPaginatedReport

## Spec source

`tools/sources/authoring/reports/actions/paginated-reports.json` — the operation located by `"x-spotultra-spotultra-id": "676"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `paginatedReport/swagger.json`, path
key `/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}`, operation
`Items_GetPaginatedReport`.

"Returns properties of the specified paginated report."

"## Permissions"

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
