---
plane: Fabric
spotultra_id: "679"
operation_id: Items_UpdatePaginatedReportDefinition
capability: reports/paginated-reports/update-paginated-report-definition
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 679 — Items_UpdatePaginatedReportDefinition

## Spec source

`tools/sources/authoring/reports/actions/paginated-reports.json` — the operation located by `"x-spotultra-spotultra-id": "679"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `paginatedReport/swagger.json`, path
key `/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}/updateDefinition`, operation
`Items_UpdatePaginatedReportDefinition`.

"Overrides the definition for the specified paginated report."

"This API supports [long running operations
(LRO)](/rest/api/fabric/articles/long-running-operation)."

## Service behaviour

The pinned spec copy makes `definition.format` optional and gives `PaginatedReportDefinition`
as its only value (`definitions["paginatedReport.PaginatedReportDefinitionFormat"]`), and the
contract and enum 309 carry it as published. On 2026-11-27 (UTC), in a development tenant, this
operation was sent with `definition.format` `PaginatedReportDefinition` and one `InlineBase64`
RDL part, on two paginated reports. Both answered 400 with `errorCode` `InvalidDefinitionFormat`
and the message `Requested item definition format is invalid`. The same requests, with the same
parts and targets and only `definition.format` left out, both answered 400
`PaginatedReportAuthoringError`, an error about importing the RDL. That isolates the format value
as what was refused. Updates with valid RDL and the member omitted succeeded in later tests
(`items/definition/41/evidence.md`). Fabric 677's create declined the same
explicit value and created a report from valid RDL with the member omitted.

On 2026-12-28 (UTC), in a development tenant, a `.platform` part with another name and description
was sent. With `updateMetadata` left out, the part was accepted and changed neither. With
`updateMetadata` `true` and the RDL under the report's current name, the update was refused twice
with 400 `MissingDefinitionParts`; with the RDL under the new name, both were applied. A report
whose data source had been changed with `power-bi/205` was sent its stored RDL again, on two
reports: the data source was then the one in the RDL.

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
