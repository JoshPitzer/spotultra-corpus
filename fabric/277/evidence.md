---
plane: Fabric
spotultra_id: "277"
operation_id: Items_UpdateEventSchemaSetDefinition
capability: event-schema-sets/event-schema-set/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 277 — Items_UpdateEventSchemaSetDefinition

## Spec source

`tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` — the operation located by `"x-spotultra-spotultra-id": "277"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` (spec record)

Overrides the definition for the specified EventSchemaSet. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition"]["post"].summary`)
Note: EventSchemaSets item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition"]["post"].description`)
Updating the EventSchemaSet's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition"]["post"].description`)
Permissions: the caller must have read and write permissions for the workspace role. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventschemaset/items/update-event-schema-set-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition`, with optional query parameter `updateMetadata`.
`updateMetadata`: when set to true and a `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file.
Request body (`UpdateEventSchemaSetDefinitionRequest`): `definition` (required, `EventSchemaSetPublicDefinition`, with `format` and `parts`, where each part has a `path`, `payload`, and `payloadType`).
200 response indicates the request completed successfully, with no response body.
202 response indicates the update is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common errors: `OperationNotSupportedForItem` — operation not supported for the requested item; `CorruptedPayload` — the provided payload is corrupted.

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, updates that left out event types, a schema or a schema version succeeded, and what was left out was still there. Members left out of an event type that was sent were cleared. A version sent with another schema was changed in place.

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
