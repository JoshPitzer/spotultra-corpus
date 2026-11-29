---
plane: Fabric
spotultra_id: "462"
operation_id: Items_GetMirroredDatabaseDefinition
capability: mirroring/mirrored-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 462 — Items_GetMirroredDatabaseDefinition

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-database.json` — the operation located by `"x-spotultra-spotultra-id": "462"` on the Fabric plane. The `parameters` array lists the required `workspaceId` and `mirroredDatabaseId` path parameters and an optional `format` query parameter — there is no `"in": "body"` parameter, so this operation takes no request body. The spec marks it `"x-ms-fabric-sdk-long-running-operation": true` and uses HTTP `POST` even though it only reads the definition; this repository's convention for Fabric `getDefinition`-style action endpoints (confirmed against sibling `getDefinition` operations authored elsewhere in this inventory, e.g. ids 513, 564, 572, 586, 621, 234, 241, and 532) records `is_write: false` for this action-shaped, POST-verbed retrieval, since it returns the current definition without modifying anything.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-database.json` (spec record)

Permissions: the caller must have *read and write* permissions for the mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getDefinition"]["post"].description`)
Required Delegated Scopes: MirroredDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroreddatabase/items/get-mirrored-database-definition

Returns the specified mirrored database public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getDefinition`, with an optional `format` query parameter (the format of the mirrored database public definition).
The documented request has no request body — only path parameters and the optional `format` query parameter.
Response `200 OK` returns a `MirroredDatabaseDefinitionResponse` containing a `definition` (`MirroredDatabaseDefinition`, made of an optional `format` and a `parts` array, each part carrying `path`, `payload`, and `payloadType`).
`202 Accepted` indicates retrieving the definition is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
`429 Too Many Requests` returns a `Retry-After` header.
Common error code: `OperationNotSupportedForItem` — operation not supported for requested item.

Note: although this operation only reads the definition and does not mutate tenant state, both the spec and the documentation state that it requires *read and write* permissions and only the ReadWrite delegated scopes (`MirroredDatabase.ReadWrite.All` or `Item.ReadWrite.All`) — there is no read-only scope alternative for this specific operation, unlike the plain `Items_GetMirroredDatabase` operation.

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
