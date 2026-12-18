---
plane: Fabric
spotultra_id: "656"
operation_id: Items_UpdateWarehouseSnapshot
capability: warehouse/warehouse-snapshot/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 656 — Items_UpdateWarehouseSnapshot

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse-snapshot.json` — the operation located by `"x-spotultra-spotultra-id": "656"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/warehouse-snapshot.json` (spec record)

"Updates the properties of the specified Warehouse snapshot." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["patch"].summary`)
Permissions: "The caller must have *read and write* permissions for the warehouse snapshot." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["patch"].description`)
Required Delegated Scopes: "WarehouseSnapshot.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["patch"].description`)
URI parameters: `warehouseSnapshotId` (path, required, string uuid) — "The Warehouse snapshot ID." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["patch"].parameters[1].description`); `workspaceId` (path, required, string uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["patch"].parameters[0].description`)
Request body (`UpdateWarehouseSnapshotRequest`): `displayName` (string) — "The Warehouse snapshot display name. The display name must follow naming rules according to item type." (`definitions["warehouseSnapshot.CreateWarehouseSnapshotRequest"].properties.displayName.description`); `description` (string) — "The Warehouse snapshot description. Maximum length is 256 characters." (`definitions["warehouseSnapshot.CreateWarehouseSnapshotRequest"].properties.description.description`); `properties` (`WarehouseSnapshotUpdateProperties`) — contains `snapshotDateTime`, "The date and time used for the Warehouse snapshot, if not provided the current date and time will be taken. If given it should be in UTC, using the YYYY-MM-DDTHH:mm:ssZ format." (`definitions["warehouseSnapshot.WarehouseSnapshotCreationPayload"].properties.snapshotDateTime.description`)
Responses: 200 OK returns the updated `WarehouseSnapshot` object; 429 Too Many Requests on rate limiting with a `Retry-After` header; other status codes include `ItemNotFound` — "The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["patch"].responses.default.description`) — and `InvalidRequest` — "Invalid update request." (`paths["/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"]["patch"].responses.default.description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-warehouse/create-manage-warehouse-snapshot.md

"Update snapshot timestamp — You can update the timestamp of an existing warehouse snapshot at any time. You can accomplish this with T-SQL commands in the context of the parent warehouse, or via the Fabric portal." — confirms the operation's `snapshotDateTime` update changes which point in time the snapshot's data reflects, and that this can be done at any time.
"Rename — You can rename a warehouse snapshot item via REST API and in the Fabric portal." — sample PATCH request shown includes `displayName` and `description` fields, confirming this operation is also used to rename or redescribe a snapshot.
"Note: When you change the configurable retention period, if a decrease to the retention period would invalidate one or more existing warehouse snapshots (because their snapshot timestamp falls outside the new retention window), the retention change is blocked. To proceed, first advance the affected snapshots to a more recent timestamp or delete them, and then update the retention period." — describes a limitation tied to updating a snapshot's timestamp relative to the workspace's retention window.

### https://learn.microsoft.com/en-us/rest/api/fabric/warehousesnapshot/items/update-warehouse-snapshot

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}`.
Sample request: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}` with a body that sets the optional members `displayName` (string), `description` (string) and `properties.snapshotDateTime` (string date-time) returns a 200 response reflecting the new `displayName`, `description`, and `properties.snapshotDateTime`.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take optional `displayName` and `description`, were each sent with an empty body, and each
answered 400 with error code `InvalidInput` and the detail `InvalidParameter`: `UpdateArtifactRequest
should have at least one valid field to update`. That detail names Fabric's shared item update
request rather than one item type, so the spec copy gives `warehouseSnapshot.UpdateWarehouseSnapshotRequest` `minProperties: 1` too, and
the contract's body root carries `min_properties: 1`: a request must send at least one of
`displayName`, `description` and `properties`.

## Upstream change

The spec copy was brought to `warehouseSnapshot/swagger.json` paths["/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
