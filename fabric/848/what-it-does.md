---
plane: Fabric
spotultra_id: "848"
operation_id: Items_GetWarehouseDefinition
capability: warehouse/warehouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 848 — Items_GetWarehouseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the public definition of a warehouse, in `sqlproj` format by default or as a `dacpac`.

Set the `format` query parameter to `dacpac` or `sqlproj`; without it `sqlproj` is used. The sensitivity label is not part of the definition.

## What it returns or changes

A read. It can be long-running: a 200 response returns `definition.format` and `definition.parts` (each with `path`, a Base64 `payload` and `payloadType` `InlineBase64`), while a 202 response gives `Location`, `x-ms-operation-id` and `Retry-After` headers to track the operation and fetch the result.

## Who can call it and at what scope

Scoped to one warehouse in one workspace. The caller needs read and write permission on the warehouse. Delegated scopes: Warehouse.ReadWrite.All or Item.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

For a warehouse protected by an encrypted sensitivity label, the caller needs usage rights to remove the label, as configured in Microsoft Purview. `OperationNotSupportedForItem` is returned when the item does not support it. No throttling limit is stated.
