---
plane: Fabric
spotultra_id: "448"
operation_id: Items_CreateMirroredCatalog
capability: mirroring/mirrored-catalog/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 448 — Items_CreateMirroredCatalog

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredCatalogs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new Mirrored Catalog item in a specified Fabric workspace. A Mirrored Catalog mirrors an Iceberg REST Catalog — Microsoft's documented example is a Dremio Iceberg REST Catalog — into OneLake: it replicates the catalog's namespace and table structure, exposing the source's Iceberg tables as OneLake shortcuts rather than copying the underlying data.

Creation is not an empty-shell operation: the request must supply a full definition upfront, naming the source connection, the namespace scope to mirror, and the specific tables to mount. There is no way to create the item first and attach a definition afterward through this call — the definition is a required part of the create request body itself (a separate operation can later update that definition).

Because provisioning a Mirrored Catalog involves setting up the mirroring connection and an auto-generated SQL analytics endpoint, the operation is a long-running operation: it can complete immediately with the finished item, or return an in-progress status that must be polled to completion.

## What it returns or changes

On success, the operation creates a new `MirroredCatalog` item in the target workspace, which will also carry an auto-provisioned SQL analytics endpoint. The request body requires `displayName` (the item's name) and `definition` (a `MirroredCatalogDefinition` object with a `format` and one or more `parts`, whose decoded payload specifies the source type such as `DremioIcebergCatalog`, a `connectionId`, a `scope` namespace path, and a list of `mountedTables`). Optional fields are `description` (up to 256 characters) and `folderId` (defaults to the workspace root if omitted).

A 201 response returns the created item's basic properties. A 202 response means provisioning is still in progress, and the response carries `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation to completion.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the request — a new item is added to that workspace only. The caller must hold the *contributor* workspace role. Required delegated scope is `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The MirroredCatalog item type is currently in Preview. The workspace must be on a supported Fabric capacity to create a Mirrored Catalog. The `scope` value in the definition payload must be a `Selectable` namespace as returned by the List Scopes API. A 429 response includes a `Retry-After` header. Documented common errors are `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, and `WorkspaceItemsLimitExceeded`.
