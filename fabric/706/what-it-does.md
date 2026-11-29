---
plane: Fabric
spotultra_id: "706"
operation_id: MaterializedLakeViews_DeleteMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/delete-mlv-execution-definition
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 706 — MaterializedLakeViews_DeleteMlvExecutionDefinition

## Operation

DELETE `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions/{mlvExecutionDefinitionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes a materialized lake view execution definition — the
configuration that determines how and when a lakehouse's materialized lake views are executed —
identified by its ID, from the specified lakehouse.

## What it returns or changes

The response carries no body on success; the execution definition is removed.

## Who can call it and at what scope

The request is scoped to one workspace, one lakehouse, and one execution definition within it.
Both user identities and service principal or managed identities are supported.

## Limitations

The caller must have contributor-level or higher permission on the lakehouse. The service
enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
