---
plane: Fabric
spotultra_id: "276"
operation_id: Items_GetEventSchemaSetDefinition
capability: event-schema-sets/event-schema-set/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 276 — Items_GetEventSchemaSetDefinition

## Spec source

`tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` — the operation located by `"x-spotultra-spotultra-id": "276"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` (spec record)

Returns the specified EventSchemaSet definition. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition"]["post"].summary`)
Note: EventSchemaSets item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition"]["post"].description`)
Permissions: the caller must have read and write permissions for the workspace role. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventschemaset/items/get-event-schema-set-definition

When you get an EventSchemaSet's public definition, the sensitivity label is not a part of the definition.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition`, with optional query parameter `format` (the format of the EventSchemaSet public definition).
200 response returns an `EventSchemaSetDefinitionResponse` object containing a `definition` (`EventSchemaSetPublicDefinition`, with `format` and `parts`, where each `EventSchemaSetPublicDefinitionPart` has a `path`, `payload`, and `payloadType` such as `InlineBase64`).
202 response indicates the definition retrieval is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error: `OperationNotSupportedForItem` — operation not supported for the requested item.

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
