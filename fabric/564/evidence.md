---
plane: Fabric
spotultra_id: "564"
operation_id: Items_GetReflexDefinition
capability: reflexes/reflex/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 564 — Items_GetReflexDefinition

## Spec source

`tools/sources/authoring/reflexes/actions/reflex.json` — the operation located by `"x-spotultra-spotultra-id": "564"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reflexes/actions/reflex.json` (spec record)

When you get a Reflex's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the reflex. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Reflex.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}/getDefinition"]["post"].description`)
Limitations: this API is blocked for a Reflex with an encrypted sensitivity label. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/reflex/items/get-reflex-definition

Returns the specified Reflex public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reflexes/{reflexId}/getDefinition`, optionally followed by a `format` query parameter (string) naming the format for the Reflex public definition.
200 response schema is `ReflexDefinitionResponse`: a `definition` field of type `ReflexDefinition`.
202 response: the request has been accepted and the definition is still being retrieved; it carries `Location`, `x-ms-operation-id` and `Retry-After` headers.
`ReflexDefinition` fields: `format` (string; supported format `json`), `parts` (array of `ReflexDefinitionPart`, each with `path`, base64-encoded `payload`, and `payloadType`).
Sample 200 response: a `definition` object whose always-present `parts` array holds a `ReflexEntities.json` part and a `.platform` part, each with a string `path`, a base64 string `payload`, and a `payloadType` (contract value `InlineBase64`).
429 response: the service rate limit was exceeded; `Retry-After` header included.
Other error codes: `OperationNotSupportedForItem` — operation not supported for requested item.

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

On 2026-12-24 (UTC), in a development tenant, this operation was sent with `format` `json`. It was refused with 400 `InvalidDefinitionFormat`. With `format` left out, the definition was returned.
