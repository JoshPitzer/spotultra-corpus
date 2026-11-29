---
plane: Fabric
spotultra_id: "397"
operation_id: Items_GetKQLDatabaseDefinition
capability: kql/kql-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 397 — Items_GetKQLDatabaseDefinition

## Spec source

`tools/sources/authoring/kql/actions/kql-database.json` — the operation located by `"x-spotultra-spotultra-id": "397"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-database.json` (spec record)

Permissions: the caller must have *read and write* permissions for the KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/getDefinition"]["post"].description`)
Required Delegated Scopes: KQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/getDefinition"]["post"].description`)
`format`: the format of the KQL database public definition. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/getDefinition"]["post"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/items/get-kql-database-definition

Returns the specified KQL database public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/getDefinition`, with optional query parameter `format`.
200 OK response returns a `KQLDatabaseDefinitionResponse` containing a `definition` (`KQLDatabaseDefinition`) made of `parts`, each with a `path`, a base64-encoded `payload`, and a `payloadType` of `InlineBase64`. 202 Accepted indicates retrieving the definition is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking.
429 Too Many Requests returns a `Retry-After` header. Other status codes: common error code `OperationNotSupportedForItem` — operation not supported for requested item.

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
