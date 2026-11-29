---
plane: Fabric
spotultra_id: "456"
operation_id: Items_UpdateMirroredCatalogDefinition
capability: mirroring/mirrored-catalog/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 456 — Items_UpdateMirroredCatalogDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full public definition of one specific Mirrored Catalog item, identified by its ID, within a specified workspace. The definition governs which namespace scope is mirrored and which specific tables are mounted from an Iceberg REST Catalog source. Submitting a new definition replaces the entire existing one — for example, to add or remove mounted tables, or to change the mirrored namespace scope. Updating the definition does not affect the item's sensitivity label, and it cannot change the source connection: the `sourceType` and `connectionId` are immutable once the item is created.

Because applying a new definition can take time, the operation supports long-running operations: it can complete immediately, or return an in-progress status that must be polled to completion.

## What it returns or changes

The request body requires a `definition` (`MirroredCatalogDefinition` with `format` and `parts`) that replaces the item's current definition. An optional `updateMetadata` query parameter, when set to true and a `.platform` file is included in the submitted definition, also updates the item's `displayName` and `description` from that file's metadata. On success, the mirroring configuration in effect for the item changes to match the submitted definition — for instance, previously mounted tables can be dropped and new ones added. A 200 response means the update completed; a 202 response means it is still in progress, tracked via `Location`, `x-ms-operation-id`, and `Retry-After` headers.

## Who can call it and at what scope

The effect is scoped to the single Mirrored Catalog item named by `mirroredCatalogId` inside the workspace named by `workspaceId`. The caller must have *read and write* permissions for that specific mirrored catalog. Required delegated scope is `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The MirroredCatalog item type is currently in Preview. The `scope` in the definition payload must be a `Selectable` namespace as returned by the List Scopes API. The `sourceType` and `connectionId` properties are immutable and cannot be changed after item creation. A 429 response includes a `Retry-After` header. Documented common errors are `OperationNotSupportedForItem` and `CorruptedPayload`.
