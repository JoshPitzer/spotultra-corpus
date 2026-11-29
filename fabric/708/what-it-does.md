---
plane: Fabric
spotultra_id: "708"
operation_id: MaterializedLakeViews_GetMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/get-mlv-execution-definition
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---
# Fabric 708 — MaterializedLakeViews_GetMlvExecutionDefinition

## Operation

GET `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of a single materialized lake view execution definition,
identified by its ID, within the specified lakehouse.

## What it returns or changes

The response body is the execution definition's properties: its execution context (current
lakehouse or a selected/all-view scope) and its refresh mode.

## Who can call it and at what scope

The request is scoped to one workspace, one lakehouse, and one execution definition within it.
Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After`
header.
