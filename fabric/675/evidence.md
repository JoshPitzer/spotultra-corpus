---
plane: Fabric
spotultra_id: "675"
operation_id: Items_DeletePaginatedReport
capability: reports/paginated-reports/delete-paginated-report
method: DELETE
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 675 — Items_DeletePaginatedReport

## Spec source

`tools/sources/authoring/reports/actions/paginated-reports.json` — the operation located by `"x-spotultra-spotultra-id": "675"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `paginatedReport/swagger.json`, path
key `/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}`, operation
`Items_DeletePaginatedReport`.

"Deletes the specified paginated report."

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

## Service behaviour

On 2026-12-27 and 2026-12-28 (UTC), in a development tenant, two paginated reports were deleted. The
workspace's list of recoverable items (Fabric 725), read afterwards, was empty. Microsoft's
[page on retention and recovery](https://learn.microsoft.com/fabric/admin/retention-recovery) does
not name the type among those that can be recovered, and says that the others are deleted for good.
