---
plane: Fabric
spotultra_id: "653"
operation_id: Items_CreateWarehouseSnapshot
capability: warehouse/warehouse-snapshot/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouseSnapshots
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 653 — Items_CreateWarehouseSnapshot

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse-snapshot.json` — the operation located by `"x-spotultra-spotultra-id": "653"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/warehouse-snapshot.json` (spec record)

Permissions: The caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["post"].description`)

Required Delegated Scopes: WarehouseSnapshot.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["post"].description`)

Limitations: "To create a Warehouse snapshot the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["post"].description`) (linking to Microsoft Fabric license types documentation).

`WarehouseSnapshotCreationPayload` fields: `parentWarehouseId` (string uuid, required) — "The parent Warehouse ID." (`definitions["warehouseSnapshot.WarehouseSnapshotProperties"].properties.parentWarehouseId.description`) `snapshotDateTime` (string date-time, optional) — "The date and time used for the Warehouse snapshot, if not provided the current date and time will be taken. If given it should be in UTC, using the YYYY-MM-DDTHH:mm:ssZ format." (`definitions["warehouseSnapshot.WarehouseSnapshotCreationPayload"].properties.snapshotDateTime.description`)

Responses: 201 Created returns a `WarehouseSnapshot` object — "Successfully created." 202 Accepted — "Request accepted, Warehouse snapshot provisioning in progress," (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation. 429 Too Many Requests — rate limit exceeded, with a `Retry-After` header. Other status codes carry common error codes: InvalidItemType (item type is invalid), ItemDisplayNameAlreadyInUse (item display name already used), CorruptedPayload (payload is corrupted), WorkspaceItemsLimitExceeded (workspace item limit exceeded).

### https://learn.microsoft.com/en-us/rest/api/fabric/warehousesnapshot/items/create-warehouse-snapshot

Creates a Warehouse snapshot in the specified workspace. This API supports long running operations (LRO).

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.

Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouseSnapshots`.

Request body fields: `displayName` (string, required) — the snapshot's display name, which has to follow the naming rules for its item type; `description` (string, optional) — the snapshot's description, at most 256 characters; `folderId` (string uuid, optional) — the folder to create the snapshot in, where an omitted or null value puts it in the workspace itself; `creationPayload` (WarehouseSnapshotCreationPayload, optional) — the snapshot's creation payload; `sensitivityLabelSettings` (SensitivityLabelSettings, optional) — settings for the snapshot's sensitivity label.

The example request is a `POST /v1/workspaces/{workspaceId}/warehouseSnapshots` whose body sets the required string `displayName`, the optional string `description`, and the optional `creationPayload` with `parentWarehouseId` (string uuid) and `snapshotDateTime` (string date-time); it returns either a 201 with the created `WarehouseSnapshot` object, or a 202 with `Location`, `x-ms-operation-id`, and `Retry-After` headers while provisioning continues.

## Upstream change

The spec copy was brought to `warehouseSnapshot/swagger.json` paths["/workspaces/{workspaceId}/warehouseSnapshots"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
