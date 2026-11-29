---
plane: Fabric
spotultra_id: "668"
operation_id: RestorePoints_ListRestorePoints
capability: warehouse/restore-points/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 668 — RestorePoints_ListRestorePoints

## Spec source

`tools/sources/authoring/warehouse/actions/restore-points.json` — the operation located by `"x-spotultra-spotultra-id": "668"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/restore-points.json` (spec record)

"Returns all restore points for a warehouse." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["get"].summary`)
"This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["get"].description`)
Permissions: "The caller must have *read* or *write* warehouse permission." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["get"].description`)
Required Delegated Scopes: "Warehouse.Read.All or Warehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["get"].description`)
URI parameters: `warehouseId` (path, required, string uuid) — "The warehouse ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["get"].parameters[1].description`); `workspaceId` (path, required, string uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["get"].parameters[0].description`); `continuationToken` (query, optional, string) — "A token for retrieving the next page of results." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["get"].parameters[2].description`)
Responses: 200 OK returns a `RestorePoints` object; 429 Too Many Requests on rate limiting with a `Retry-After` header; other status codes include `InvalidItemType` — "Invalid item type." (`paths["/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints"]["get"].responses.default.description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-warehouse/restore-in-place.md

"Restore points are recovery points of the warehouse created by copying only the metadata while referencing the data files in OneLake." — confirms restore points are per-warehouse recovery checkpoints, distinct from warehouse snapshots.
"Fabric automatically creates warehouse restore points, and you can create user-defined restore points." — corroborates the two `creationMode` values, `SystemCreated` and `UserDefined`.
"The system-created restore points are created automatically every eight hours when the warehouse is active and the capacity is not paused." — describes when system-created restore points appear in the list this operation returns.
"System-created restore points can't be deleted, as the restore points are used to maintain service level agreements (SLAs) for recovery." — corroborates that not every listed restore point can be removed.
"Fabric deletes both system-created and user-defined warehouse restore points at the expiry of the configured retention period. The default retention period is 30 calendar days, and by default Fabric retains a minimum of 20 system-created or user-defined restore points." — describes the retention window governing which restore points appear in the list.

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/restore-points/list-restore-points

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints`, with optional parameters: `...?continuationToken={continuationToken}`.
`RestorePoints` fields: `continuationToken`, `continuationUri` (pagination), and `value` (an array of `RestorePoint`).
`RestorePoint` fields: `id` — the restore point's ID; `displayName` — its name; `description` — its description; `creationMode` (`UserDefined` or `SystemCreated`) — how the restore point was created; `creationDetails` (`RestorePointEventDetails`) — metadata about its creation, containing `eventDateTime` (UTC timestamp of the restore point event) and `eventInitiator` (the principal that initiated the event, null for system-created restore points).
Sample request: a `GET` on `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints` returns a 200 response whose always-present `value` array holds `RestorePoint` objects; each item's `creationMode` is `UserDefined` or `SystemCreated`, and its nullable `creationDetails.eventInitiator` identifies the initiating principal for a user-defined restore point and is null for a system-created one.

### https://learn.microsoft.com/en-us/fabric/data-warehouse/restore-in-place

Security: listing restore points, whether the system created them or a user defined them, is open to anyone who has the Workspace Administrator, Member, Contributor or Viewer workspace role. This corroborates the spec's requirement of read or write permission on the warehouse for listing restore points.
