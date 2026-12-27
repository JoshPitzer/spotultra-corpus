---
plane: Fabric
spotultra_id: "272"
operation_id: Items_CreateEventSchemaSet
capability: event-schema-sets/event-schema-set/create
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 272 — Items_CreateEventSchemaSet

## Spec source

`tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` — the operation located by `"x-spotultra-spotultra-id": "272"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` (spec record)

Creates an EventSchemaSet in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["post"].summary`)
Note: EventSchemaSets item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["post"].description`)
Permissions: the caller must have a contributor workspace role. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["post"].description`)
Limitations: to create an EventSchemaSet the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventschemaset/items/create-event-schema-set

To create an EventSchemaSet with a public definition, refer to the EventSchemaSet definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventSchemaSets`.
Request body (`CreateEventSchemaSetRequest`): `displayName` (required, the EventSchemaSet display name), `definition` (optional `EventSchemaSetPublicDefinition`, the public definition), `description` (optional, maximum length 256 characters), `sensitivityLabelSettings` (optional, the sensitivity label settings for the EventSchemaSet).
201 response returns the created `EventSchemaSet` object.
202 response indicates the EventSchemaSet is still provisioning, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common errors: `InvalidItemType` — item type is invalid; `ItemDisplayNameAlreadyInUse` — item display name is already used; `CorruptedPayload` — the provided payload is corrupted; `WorkspaceItemsLimitExceeded` — workspace item limit exceeded.

## Upstream change

The spec copy was brought to `eventSchemaSet/swagger.json` paths["/workspaces/{workspaceId}/eventSchemaSets"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.
