---
plane: Fabric
spotultra_id: "627"
operation_id: Items_UpdateSQLDatabasesDefinition
capability: sql/sql-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 627 — Items_UpdateSQLDatabasesDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the public schema definition of an existing SQL database with a new one supplied in the request. It replaces the database's `dacpac` or `sqlproj` definition content wholesale — this is a schema-level change, distinct from editing the database's description or other basic properties. Updating the definition does not affect the database's sensitivity label, which is managed separately.

When the supplied definition includes a `.platform` file and the `updateMetadata` parameter is set to true, the item's Fabric metadata (such as its display name) is updated from that file as part of the same call. Because applying a new definition can take time, the operation supports long-running operations: it may complete immediately or require the caller to poll until it finishes.

## What it returns or changes

The database's public definition is replaced with the `definition` object supplied in the request body — a `format` and a `parts` array, each part carrying a `path`, `payload`, and `payloadType`. On success the response is HTTP 200 with no body, or HTTP 202 with `Location`, `x-ms-operation-id`, and `Retry-After` headers if the update is still in progress. If `updateMetadata` is set and a `.platform` file is present, the item's metadata is updated from it as well.

## Who can call it and at what scope

The change is scoped to the single database named in the path. The caller must have *read and write* permissions for that SQL database. The required delegated scopes are SQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

`OperationNotSupportedForItem` is returned if this operation isn't supported for the requested item, and `CorruptedPayload` if the supplied definition payload is invalid. A 429 response includes a `Retry-After` header.
