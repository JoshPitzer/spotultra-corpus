---
plane: Fabric
spotultra_id: "216"
operation_id: Items_DeleteDataflow
capability: dataflows/dataflows/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 216 — Items_DeleteDataflow

## Spec source

`tools/sources/authoring/dataflows/actions/dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "216"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflows.json` (spec record)

Deletes the specified Dataflow. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the dataflow. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}"]["delete"].description`)
Required Delegated Scopes: Dataflow.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/items/delete-dataflow

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows/{dataflowId}`, with optional parameter `hardDelete`.
URI parameters: `dataflowId` (path, required, string uuid) — the Dataflow ID; `workspaceId` (path, required, string uuid) — the workspace ID; `hardDelete` (query, optional, boolean) — when true, the item is permanently deleted and cannot be recovered; when false or not specified, the item is soft-deleted if the item type supports it.
Responses: `200 OK` with no response body; `429 Too Many Requests` returns `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error codes `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable`, `UnsupportedItemType`, `TenantSwitchDisabled`, `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`.
Two documented examples: a plain `DELETE /v1/workspaces/{workspaceId}/dataflows/{dataflowId}` (soft delete by default) and the same call with the optional boolean `hardDelete` query parameter set to true for permanent removal, both answering `200` — confirming the operation supports both soft and hard deletion of one specific Dataflow item.
