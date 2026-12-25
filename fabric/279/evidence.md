---
plane: Fabric
spotultra_id: "279"
operation_id: Items_CreateEventhouse
capability: eventhouse/eventhouse/create
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 279 — Items_CreateEventhouse

## Spec source

`tools/sources/authoring/eventhouse/actions/eventhouse.json` — the operation located by `"x-spotultra-spotultra-id": "279"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventhouse/actions/eventhouse.json` (spec record)

Creates an eventhouse in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/eventhouses"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/eventhouses"]["post"].description`)
Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/eventhouses"]["post"].description`)
Required Delegated Scopes: Eventhouse.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventhouses"]["post"].description`)
Limitations: to create an eventhouse the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/eventhouses"]["post"].description`)
Common error codes: InvalidItemType - Item type is invalid; ItemDisplayNameAlreadyInUse - Item display name is already used; CorruptedPayload - The provided payload is corrupted; WorkspaceItemsLimitExceeded - Workspace item limit exceeded. (`paths["/v1/workspaces/{workspaceId}/eventhouses"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventhouse/items/create-eventhouse

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventhouses`.
Request body: `displayName` (required) — the eventhouse display name, which can contain alphanumeric characters, underscores, periods, and hyphens; special characters aren't supported. Optional fields: `creationPayload` (use `definition` or `creationPayload`, not both), `definition` (the eventhouse public definition; use `definition` or `creationPayload`, not both), `description` (max 256 characters), `folderId` (defaults to the workspace as folder if not specified), `sensitivityLabelSettings`.
201 Created returns the created `Eventhouse` object.
202 Accepted indicates the eventhouse provisioning is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.

## Upstream change

The spec copy was brought to `eventhouse/swagger.json` paths["/workspaces/{workspaceId}/eventhouses"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the create succeeded.

A create without a definition also made one KQL database of the same name. Creates with an `EventhouseProperties.json` part made none.

On 2026-12-23 (UTC), in the same tenant, a create with both `definition` and `creationPayload` was refused with 400 `RequestWithDefinitionAndCreationPayloadNotSupported`.
