---
plane: Fabric
spotultra_id: "536"
operation_id: Items_DeleteOperationsAgent
capability: agents/operations-agent/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 536 — Items_DeleteOperationsAgent

## Spec source

`tools/sources/authoring/agents/actions/operations-agent.json` — the operation located by `"x-spotultra-spotultra-id": "536"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/operations-agent.json` (spec record)

Summary: "Deletes the specified OperationsAgent." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["delete"].summary`)
Note: OperationsAgent item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["delete"].description`)
Permissions: "The caller must have *write* permissions for the OperationsAgent." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["delete"].description`)
Parameter `workspaceId` (path, uuid, required): "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["delete"].parameters[0].description`)
Parameter `operationsAgentId` (path, uuid, required): "The OperationsAgent ID." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["delete"].parameters[1].description`)
Parameter `hardDelete` (query, boolean, optional): "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["delete"].parameters[2].description`)
Response 200: "Request completed successfully" (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["delete"].responses["200"].description`) — no response body.
429 response: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["delete"].responses["429"].description`)
Default error response common codes: "ItemNotFound - The requested item was not found. InsufficientWorkspaceRole - User doesn't have sufficient workspace role. FeatureNotAvailable - This could be due to the soft deletion feature not being available. UnsupportedItemType - This could be due to the soft deletion feature not supported by the requested item type. TenantSwitchDisabled - This could be due to the soft deletion feature being disabled by the tenant admin. InvalidTargetItemStateForSoftDeletion - The item is in invalid states for soft deletion. InvalidParentItemStateForSoftDeletion - The item's parent item is not in Active state." (`paths["/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/operationsagent/items/delete-operations-agent

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}`, with optional query parameter `hardDelete`.
Sample requests confirm both plain delete (soft delete by default) and `?hardDelete=True` (permanent delete) forms, each returning status 200.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/delete-item

This is the generic, item-type-agnostic Core "Delete Item" page, consulted to corroborate the shared delete-item behavior pattern (soft delete by default, `hardDelete` query parameter, same error code set) that the OperationsAgent-specific page above also documents.
Permissions detail present here but not restated on the OperationsAgent-specific page: a soft delete requires *write* permissions for the item, while a hard (permanent) delete requires the caller to hold the workspace *Admin* role.
Additional context: for item types that support it, a delete is soft by default, and soft-deleted items still count against each workspace's maximum number of items.

## Notes

- The spec documents the `hardDelete` parameter and the common error codes but does not say that hard (permanent) deletion additionally requires the workspace *Admin* role. That detail comes from the generic Core "Delete Item" documentation page, which describes the same soft-delete/hard-delete pattern this OperationsAgent-specific endpoint follows, and is cited above.
- This is a DELETE that removes (soft- or, with `hardDelete=true`, permanently) an existing OperationsAgent item.
