---
plane: Fabric
spotultra_id: "283"
operation_id: Items_GetEventhouseDefinition
capability: eventhouse/eventhouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 283 — Items_GetEventhouseDefinition

## Spec source

`tools/sources/authoring/eventhouse/actions/eventhouse.json` — the operation located by `"x-spotultra-spotultra-id": "283"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventhouse/actions/eventhouse.json` (spec record)

Returns the specified eventhouse public definition. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/getDefinition"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the eventhouse. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Eventhouse.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventhouse/items/get-eventhouse-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/getDefinition`, with an optional `format` query parameter for the format of the eventhouse public definition.
200 OK returns an `EventhouseDefinitionResponse` containing the `definition`, which is made up of `parts` — each part has a `path`, a base64 `payload`, and a `payloadType`.
202 Accepted indicates that retrieving the definition is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.
Common error code: OperationNotSupportedForItem - Operation not supported for requested item.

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

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, this operation was sent with `format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `format` left out, the definition was returned.
