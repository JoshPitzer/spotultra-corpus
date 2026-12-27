---
plane: Fabric
spotultra_id: "658"
operation_id: Items_CreateWarehouse
capability: warehouse/warehouse/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouses
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 658 — Items_CreateWarehouse

## Operation

POST `/v1/workspaces/{workspaceId}/warehouses` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new warehouse item inside a specified Microsoft Fabric workspace. A warehouse is a SQL-based data warehousing item in Fabric, and this call provisions a brand-new one rather than modifying or referencing anything that already exists.

The caller supplies a display name for the new warehouse and, optionally, a description, a target folder within the workspace, a collation setting, and sensitivity label settings. If no folder is specified, the warehouse is created directly in the workspace rather than inside a folder. To create the warehouse with its tables and views, supply a `definition` (a SQL project or a dacpac) instead of the `creationPayload` that sets the collation. A request takes one of the two, not both.

Because provisioning a warehouse takes time, this operation is a long-running operation (LRO). The initial response may indicate the warehouse was created immediately, or it may indicate the request was accepted and provisioning is still in progress, in which case the caller tracks completion through the returned operation status.

## What it returns or changes

On immediate success, the response is the newly created `Warehouse` object, including its generated `id`, `displayName`, `description`, `type`, `workspaceId`, and `properties` (which include the warehouse's connection string, creation date, and collation type). When provisioning is still underway, the response instead includes a `Location` header, an `x-ms-operation-id`, and a `Retry-After` value so the caller can poll for the operation's outcome.

This operation changes workspace state by adding a new warehouse item to the workspace. Notable optional parameters: `folderId` places the warehouse in a specific folder instead of the workspace root; `creationPayload.collationType` sets whether the warehouse uses case-sensitive or case-insensitive collation; `sensitivityLabelSettings` applies a sensitivity label to the new item.

## Who can call it and at what scope

The effect is scoped to the single workspace identified by `workspaceId` — the new warehouse is created only in that workspace, not tenant-wide. The caller must hold at least the contributor workspace role for that workspace. It requires the delegated scope Warehouse.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identity callers are supported.

## Limitations

To create a warehouse, the workspace must be on a supported Fabric capacity. `definition` and `creationPayload` cannot be combined: Fabric refuses both together with `RequestWithDefinitionAndCreationPayloadNotSupported`. The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. The operation may complete asynchronously as a long-running operation rather than synchronously.
