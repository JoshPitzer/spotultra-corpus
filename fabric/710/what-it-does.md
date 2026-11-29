---
plane: Fabric
spotultra_id: "710"
operation_id: MaterializedLakeViews_CreateMlvExecutionDefinition
capability: lakehouse/materialized-lake-view-execution-definitions/create-mlv-execution-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---
# Fabric 710 — MaterializedLakeViews_CreateMlvExecutionDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/mlvexecutiondefinitions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new materialized lake view execution definition on the specified
lakehouse, configuring its execution context (current lakehouse, or a selected or all-view
scope) and refresh mode.

## What it returns or changes

On success (201) the response body is the newly created execution definition.

## Who can call it and at what scope

The request is scoped to one workspace and one lakehouse within it. Both user identities and
service principal or managed identities are supported.

## Limitations

The caller must have contributor-level or higher permission on the lakehouse. The service
enforces a rate limit; when exceeded, it returns HTTP 429 with a `Retry-After` header.
