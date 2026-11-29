---
plane: Fabric
spotultra_id: "448"
operation_id: Items_CreateMirroredCatalog
capability: mirroring/mirrored-catalog/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 448 — Items_CreateMirroredCatalog

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-catalog.json` — the operation located by `"x-spotultra-spotultra-id": "448"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-catalog.json` (spec record)

Creates a MirroredCatalog in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs"]["post"].summary`)
Note: MirroredCatalog item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"]["delete"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs"]["post"].description`)
Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredCatalogs"]["post"].description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/mirroring/catalog-mirroring/dremio.md

Creating a mirrored Dremio catalog defaults to "Automatically sync future tables" enabled, so newly created Iceberg tables in selected namespaces are picked up without a manual refresh; schema/data changes to existing tables follow normal propagation intervals.

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredcatalog/items/create-mirrored-catalog

To create a MirroredCatalog with a public definition, the documentation refers to the MirroredCatalog definition article.
Limitations: the workspace must be on a supported Fabric capacity; the `scope` in the definition payload must be a `Selectable` namespace as returned by the List Scopes API.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredCatalogs`.
Request body (`CreateMirroredCatalogRequest`): `displayName` (required), `definition` (required, a `MirroredCatalogDefinition` with `format` and `parts`), `description` (optional, max 256 characters), `folderId` (optional; workspace root used if omitted).
The documented request carries the definition in the required `definition.parts` array (each part a `path`, an encoded `payload` and a `payloadType`); the decoded part names a source type with a `connectionId` and `scope`, plus a list of `mountedTables` each identifying a fully qualified source scope and table name.
Responses: 201 Created returns the new `MirroredCatalog`; 202 Accepted (with `Location`, `x-ms-operation-id`, `Retry-After` headers) means provisioning is in progress and must be tracked as a long-running operation.
429 response returns a `Retry-After` header.
Common errors: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`.

### https://learn.microsoft.com/en-us/fabric/mirroring/catalog-mirroring/dremio

Mirroring connects to a Dremio Iceberg REST Catalog endpoint, authenticating with credential vending or a Dremio-issued Personal Access Token.
The user selects which namespaces are included as schemas and can exclude specific tables at creation time.

## Upstream change

The spec copy was brought to `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
