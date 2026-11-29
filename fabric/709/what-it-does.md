---
plane: Fabric
spotultra_id: "709"
operation_id: MaterializedLakeViews_UpdateMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/update-mlv-execution-definition
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 709 — MaterializedLakeViews_UpdateMlvExecutionDefinition

## Operation

PATCH `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties — execution context and refresh mode — of an existing
materialized lake view execution definition on the specified lakehouse.

## What it returns or changes

On success the response is the updated execution definition.

## Who can call it and at what scope

The request is scoped to one workspace, one lakehouse, and one execution definition within it.
Both user identities and service principal or managed identities are supported.

## Limitations

The caller must have contributor-level or higher permission on the lakehouse. The service
enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
