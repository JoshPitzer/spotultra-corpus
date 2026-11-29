---
plane: Fabric
spotultra_id: "231"
operation_id: Items_DeleteDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 231 — Items_DeleteDigitalTwinBuilderFlow

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` — the operation located by `"x-spotultra-spotultra-id": "231"` on the Fabric plane. The spec's `parameters` array lists the `workspaceId` and `digitalTwinBuilderFlowId` path parameters and an optional `hardDelete` query parameter — there is no `"in": "body"` parameter, so this operation takes no request body.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` (spec record)

Deletes the specified Digital Twin Builder Flow. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["delete"].summary`)
Digital Twin Builder Flow item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["delete"].description`)
Permissions: the caller must have *write* permissions for the digital twin builder flow. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["delete"].description`)
Common error codes: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable`, `UnsupportedItemType`, `TenantSwitchDisabled`, `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilderflow/items/delete-digital-twin-builder-flow

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}`, with an optional `hardDelete` query parameter.
`hardDelete`: when `true`, the item is permanently deleted and cannot be recovered; when `false` or omitted, the item is soft-deleted if the item type supports it.
Response `200 OK` indicates the request completed successfully, with no response body shown in the documented examples.
429 response returns a `Retry-After` header.
