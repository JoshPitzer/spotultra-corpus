---
plane: Fabric
spotultra_id: "709"
operation_id: MaterializedLakeViews_UpdateMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/update-mlv-execution-definition
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 709 — MaterializedLakeViews_UpdateMlvExecutionDefinition

## Spec source

`tools/sources/authoring/lakehouse/actions/materialized-lake-view-execution-definitions.json` — the operation located by `"x-spotultra-spotultra-id": "709"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `lakehouse/swagger.json`, path key
`/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}`,
operation `MaterializedLakeViews_UpdateMlvExecutionDefinition`.

"Updates the specified materialized lake views execution definition."

"Only the fields provided in the request body are updated; omitted fields retain their existing
values."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
