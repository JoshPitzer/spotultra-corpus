---
plane: Fabric
spotultra_id: "456"
operation_id: Items_UpdateMirroredCatalogDefinition
capability: mirroring/mirrored-catalog/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 456 — Items_UpdateMirroredCatalogDefinition

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "456"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-catalog.json` (spec record)

Overrides the definition for the specified MirroredCatalog. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition"]["post"].summary`)
Note: MirroredCatalog item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition"]["post"].description`)
Updating the MirroredCatalog's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the mirrored catalog. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredcatalog/items/update-mirrored-catalog-definition

Limitations: the `scope` in the definition payload must be a `Selectable` namespace as returned by the List Scopes API; the `sourceType` and `connectionId` properties are immutable and cannot be changed after item creation.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition`, with an optional `updateMetadata` query parameter — when true and a `.platform` file is included in the definition, the item's display name/description are updated from that file's metadata.
Request body (`UpdateMirroredCatalogDefinitionRequest`) requires a `definition` (`MirroredCatalogDefinition` with `parts`).
The documented request sends the required `definition.parts` array (each part a `path`, an encoded `payload` and a `payloadType`) whose decoded definition replaces the mounted-tables list, adding further tables alongside the pre-existing ones.
Responses: 200 OK means the update completed; 202 Accepted (with `Location`, `x-ms-operation-id`, `Retry-After` headers) means the update is in progress and must be tracked as a long-running operation.
429 response returns a `Retry-After` header.
Common errors: `OperationNotSupportedForItem`, `CorruptedPayload` — the provided payload is corrupted.
