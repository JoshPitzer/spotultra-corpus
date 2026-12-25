---
plane: Fabric
spotultra_id: "849"
operation_id: Items_UpdateWarehouseDefinition
capability: warehouse/warehouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 849 — Items_UpdateWarehouseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Applies the supplied definition parts to a warehouse: it creates and changes the objects they hold. Tables, views and shared queries left out of them stay.

The body requires `definition.parts` (each with `path`, a Base64 `payload` and `payloadType` `InlineBase64`) and can name `definition.format`. When the `updateMetadata` query parameter is true and a `.platform` part is included, the item's metadata is updated from it too. The sensitivity label is not affected.

## What it returns or changes

Changes the warehouse's objects to match the supplied ones. It can be long-running: 200 means done, with no body, and 202 means the update is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it.

## Who can call it and at what scope

Scoped to one warehouse in one workspace. The caller needs read and write permission on the warehouse. Delegated scopes: Warehouse.ReadWrite.All or Item.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

Dropping a column from a table that holds rows is refused, and the table keeps its rows. Errors include `OperationNotSupportedForItem` and `CorruptedPayload`. No throttling limit is stated.
