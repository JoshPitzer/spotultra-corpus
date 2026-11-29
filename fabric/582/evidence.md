---
plane: Fabric
spotultra_id: "582"
operation_id: Items_DeleteSemanticModel
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 582 — Items_DeleteSemanticModel

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "582"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Deletes the specified semantic model. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the semantic model. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}"]["delete"].description`)
Required Delegated Scopes: SemanticModel.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/semanticmodel/items/delete-semantic-model

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}`, with optional query parameter `hardDelete` (boolean). When `true`, the item is permanently deleted and cannot be recovered; when `false` or omitted, the item is soft-deleted if the item type supports it.
Response: 200 OK, no body.
Documented error codes: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported for the item type), `TenantSwitchDisabled` (soft deletion disabled by tenant admin), `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`.
429 Too Many Requests returns a `Retry-After` header.
