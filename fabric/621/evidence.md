---
plane: Fabric
spotultra_id: "621"
operation_id: Items_GetSQLDatabaseDefinition
capability: sql/sql-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 621 — Items_GetSQLDatabaseDefinition

## Spec source

`tools/sources/authoring/sql/actions/sql-database.json` — the operation located by `"x-spotultra-spotultra-id": "621"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-database.json` (spec record)

When you get a SQL database's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the SQL database. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/getDefinition"]["post"].description`)
Required Delegated Scopes: SQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqldatabase/items/get-sql-database-definition

Returns the specified SQL database public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/getDefinition`, with an optional `format` query parameter (`dacpac`, the default, or `sqlproj`).
Responses: 200 OK returns a `SQLDatabaseDefinitionResponse` containing a `definition` object (`format` and a `parts` array of definition parts, each with `path`, `payload`, and `payloadType`); 202 Accepted means retrieving the definition is still in progress, returning `Location`, `x-ms-operation-id`, and `Retry-After` headers to track the long-running operation.
Common error code: `OperationNotSupportedForItem` — operation not supported for requested item. A 429 response returns a `Retry-After` header.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
