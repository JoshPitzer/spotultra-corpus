---
plane: Fabric
spotultra_id: "710"
operation_id: MaterializedLakeViews_CreateMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/create-mlv-execution-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 710 — MaterializedLakeViews_CreateMlvExecutionDefinition

## Spec source

`tools/sources/authoring/lakehouse/actions/materialized-lake-view-execution-definitions.json` — the operation located by `"x-spotultra-spotultra-id": "710"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `lakehouse/swagger.json`, path key
`/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions`, operation
`MaterializedLakeViews_CreateMlvExecutionDefinition`.

"Creates a materialized lake views execution definition."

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
