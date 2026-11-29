---
plane: Fabric
spotultra_id: "471"
operation_id: Items_DeleteMLExperiment
capability: ml/ml-experiment/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 471 — Items_DeleteMLExperiment

## Spec source

`tools/sources/authoring/ml/actions/ml-experiment.json` — the operation located by `"x-spotultra-spotultra-id": "471"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/ml-experiment.json` (spec record)

Deletes the specified machine learning experiment. (`paths["/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the ML experiment. (`paths["/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"]["delete"].description`)
Required Delegated Scopes: MLExperiment.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mlexperiment/items/delete-ml-experiment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI parameters: `workspaceId` (path, required), `mlExperimentId` (path, required); `hardDelete` (query, boolean, optional) — when `true`, the item is permanently deleted and cannot be recovered; when `false` or not specified, the item is soft-deleted if the item type supports soft deletion.
200 OK indicates the request completed successfully; no response body.
Other error codes: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported by this item type), `TenantSwitchDisabled` (soft deletion disabled by tenant admin), `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`.
