---
plane: Fabric
spotultra_id: "621"
operation_id: Items_GetSQLDatabaseDefinition
capability: sql/sql-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 621 — Items_GetSQLDatabaseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the public definition of a specific SQL database — the schema content that describes the database's structure, in either `dacpac` or `sqlproj` format. It is a read operation despite using the POST method: it returns the definition's content rather than the database's basic properties (which are covered separately), and it changes nothing about the database itself. The sensitivity label applied to the database is explicitly not part of this definition.

Retrieving the definition can be asynchronous: this operation supports long-running operations, so the service may return the definition directly or accept the request and require the caller to poll until it's ready.

## What it returns or changes

On success (HTTP 200), the response is a `SQLDatabaseDefinitionResponse` containing a `definition` object with a `format` (`dacpac` or `sqlproj`) and a `parts` array — each part carrying a `path` (such as a `.dacpac`, `.sqlproj`, or `.sql` file path), a `payload` (the content, typically base64-encoded), and a `payloadType`. If retrieval is still in progress, the response is HTTP 202 with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking completion. Nothing about the database changes as a result of this call.

## Who can call it and at what scope

The result is scoped to the single database named in the path. The caller must have *read and write* permissions for that SQL database. The required delegated scopes are SQLDatabase.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

`OperationNotSupportedForItem` is returned if this operation isn't supported for the requested item. A 429 response includes a `Retry-After` header. The optional `format` parameter only supports `dacpac` (default) and `sqlproj`.
