---
plane: Fabric
spotultra_id: "677"
operation_id: Items_CreatePaginatedReport
capability: reports/paginated-reports/create-paginated-report
method: POST
path: /v1/workspaces/{workspaceId}/paginatedReports
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 677 — Items_CreatePaginatedReport

## Spec source

`tools/sources/authoring/reports/actions/paginated-reports.json` — the operation located by `"x-spotultra-spotultra-id": "677"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `paginatedReport/swagger.json`, path
key `/workspaces/{workspaceId}/paginatedReports`, operation `Items_CreatePaginatedReport`.

"Creates a paginated report in the specified workspace."

"This API supports [long running operations
(LRO)](/rest/api/fabric/articles/long-running-operation)."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.

## Upstream change

The spec copy was brought to `paginatedReport/swagger.json` paths["/workspaces/{workspaceId}/paginatedReports"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+folderId]`

## Service behaviour

The create reference requires a definition and lists `folderId` as optional. The definition
article specifies a Base64-encoded RDL part with a filename matching the report's display
name, and allows an optional `.platform` part. [Create Paginated Report](https://learn.microsoft.com/en-us/rest/api/fabric/paginatedreport/items/create-paginated-report) and [Paginated Report definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/paginatedreport-definition).

Microsoft's create example includes `definition.format` with the value
`PaginatedReportDefinition`. The contract makes that field optional. The service declined
the explicit value on both the generic and dedicated create routes. The dedicated route
created a report with valid RDL parts and the field omitted. Folder placement in that workflow
used a separate same-workspace move, so direct placement via `folderId` is documented by the
request contract and the create reference.

## Operation-scoped format refusal

The service rejected the explicit `PaginatedReportDefinition` value with HTTP 400 `InvalidDefinitionFormat`. Holding the remaining create inputs and valid static RDL parts fixed, omitting only format returned a completed HTTP 201 response. The maintained service-refusal ruling blocks the rejected literal on this create operation. Enum 309 and the separate update operation retain their own schema and independently recorded behavior.

## Copies

PowerBI 202 and PowerBI 276 copy an existing paginated report. Their evidence cards record the tests.
