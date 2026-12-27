---
plane: Fabric
spotultra_id: "237"
operation_id: Items_CreateDigitalTwinBuilder
capability: ontologies/digital-twin-builder/create
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 237 — Items_CreateDigitalTwinBuilder

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder.json` — the operation located by `"x-spotultra-spotultra-id": "237"` on the Fabric plane. The request body schema `digitalTwinBuilder.CreateDigitalTwinBuilderRequest` marks only `displayName` as required; `description`, `definition`, and `sensitivityLabelSettings` are all optional properties, so the spec supports creating an empty-shell item (with just a display name) as well as creating one with a full ontology definition supplied upfront. The operation is flagged `x-ms-fabric-sdk-long-running-operation: true`.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder.json` (spec record)

Creates a DigitalTwinBuilder in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["post"].summary`)
Digital Twin Builder item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["post"].description`)
"To create digitaltwinbuilder with definition, refer to DigitalTwinBuilder definition." (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["post"].description`)
Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["post"].description`)
Limitations: "To create a digitaltwinbuilder the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["post"].description`)
Request body: `displayName` (required) — "must follow naming rules according to item type i.e., It should start with letter, only has numbers and letters or _ and is less than 100" (`definitions["digitalTwinBuilder.CreateDigitalTwinBuilderRequest"].properties.displayName.description`); `description` (optional, max 256 characters); `definition` (optional, a `DigitalTwinBuilderDefinition`); `sensitivityLabelSettings` (optional).
Common error codes: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`. (`paths["/v1/workspaces/{workspaceId}/digitaltwinbuilders"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilder/items/create-digital-twin-builder

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitaltwinbuilders`.
The documentation includes two worked examples: one creating a digitaltwinbuilder with only `displayName` and `description`, and a second creating one with a full `definition` object containing `parts` — confirming the API supports both empty-shell creation and creation with a definition supplied upfront.
Responses: `201 Created` returns the created `DigitalTwinBuilder`; `202 Accepted` indicates provisioning is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers.

## Upstream change

The spec copy was brought to `digitalTwinBuilder/swagger.json` paths["/workspaces/{workspaceId}/digitaltwinbuilders"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the create succeeded.

A create with a space in `displayName` was refused on 2026-12-25 (UTC) with 400 `BadArtifactCreateRequest`. The message asks for a name that starts with a letter, is shorter than 90 characters and holds only letters, numbers and underscores. The spec copy says shorter than 100. The contract takes the service's limit. Only the space was tested.
