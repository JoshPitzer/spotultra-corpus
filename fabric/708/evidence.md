---
plane: Fabric
spotultra_id: "708"
operation_id: MaterializedLakeViews_GetMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/get-mlv-execution-definition
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---
# Fabric 708 — MaterializedLakeViews_GetMlvExecutionDefinition

## Spec source

`tools/sources/authoring/lakehouse/actions/materialized-lake-view-execution-definitions.json` — the operation located by `"x-spotultra-spotultra-id": "708"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `lakehouse/swagger.json`, path key
`/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}`,
operation `MaterializedLakeViews_GetMlvExecutionDefinition`.

"Returns the specified materialized lake views execution definition."

"## Permissions"

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The pinned specification defines the operation. The shared response model for fabric/707 through fabric/710 also accommodates observed service responses. In All mode the service can include `selectedMlvs` with a null value. The `settings`, `settings.environment` and `extendedLineageExecutionContext` containers can be null. Selected mode still requires the selection field. These allowances apply only to responses.
