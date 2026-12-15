---
plane: Fabric
spotultra_id: "707"
operation_id: MaterializedLakeViews_ListMlvExecutionDefinitions
capability: lakehouse/materialized-lake-view-execution-definitions/list-mlv-execution-definitions
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions
host: api.fabric.microsoft.com
is_write: false
document: evidence
---
# Fabric 707 — MaterializedLakeViews_ListMlvExecutionDefinitions

## Spec source

`tools/sources/authoring/lakehouse/actions/materialized-lake-view-execution-definitions.json` — the operation located by `"x-spotultra-spotultra-id": "707"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `lakehouse/swagger.json`, path key
`/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions`, operation
`MaterializedLakeViews_ListMlvExecutionDefinitions`.

"Returns a list of materialized lake views execution definitions for a lakehouse."

"This API supports [pagination](/rest/api/fabric/articles/pagination)."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The pinned specification defines the operation. The shared response model for fabric/707 through fabric/710 also accommodates observed service responses. In All mode the service can include `selectedMlvs` with a null value. The `settings`, `settings.environment` and `extendedLineageExecutionContext` containers can be null. Selected mode still requires the selection field. These allowances apply only to responses.
