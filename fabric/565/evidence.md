---
plane: Fabric
spotultra_id: "565"
operation_id: Items_UpdateReflexDefinition
capability: reflexes/reflex/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 565 — Items_UpdateReflexDefinition

## Spec source

`tools/sources/authoring/reflexes/actions/reflex.json` — the operation located by `"x-spotultra-spotultra-id": "565"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reflexes/actions/reflex.json` (spec record)

Updating the Reflex's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the reflex. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Reflex.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}/updateDefinition"]["post"].description`)
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reflexes/{reflexId}/updateDefinition`, with optional query parameter `updateMetadata` (boolean; "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file" (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}/updateDefinition"]["post"].parameters[2].description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/reflex/items/update-reflex-definition

Overrides the definition for the specified Reflex. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Request body (`UpdateReflexDefinitionRequest`): required `definition` field of type `ReflexDefinition` (a `format` and a `parts` array, each part with `path`, base64 `payload`, and `payloadType`).
A `200` response means the request finished, with no body. A `202` response means the definition update was accepted and is still running; it carries the `Location`, `x-ms-operation-id` and `Retry-After` headers.
The sample request sets the optional boolean `updateMetadata` query parameter to `true` and sends the required `definition` object with its required `parts` array, a `ReflexEntities.json` part and a `.platform` part, each carrying a string `path`, a base64 string `payload` and a `payloadType` (`InlineBase64`).
429 response: the service rate limit was exceeded; `Retry-After` header included.
Other error codes: `OperationNotSupportedForItem` — operation not supported for requested item; `CorruptedPayload` — the provided payload is corrupted.

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, this operation was sent with `definition.format` `json`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the update succeeded.
