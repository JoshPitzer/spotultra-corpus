---
plane: Fabric
spotultra_id: "353"
operation_id: Items_ListItemConnections
capability: fabric-items/item/list-connections
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/connections
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 353 — Items_ListItemConnections

## Spec source

`tools/sources/authoring/fabric-items/actions/item.json` — the operation located by `"x-spotultra-spotultra-id": "353"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/item.json` (spec record)

"Returns the list of connections that the specified item is connected to. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/connections"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/items/{itemId}/connections"]["get"].description`)
"The caller must have *read and write* permissions for the item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/connections"]["get"].description`)
Required Delegated Scopes: "Generic scope: Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/connections"]["get"].description`) or "Specific scope: *itemType*.ReadWrite.All (for example: Notebook.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/connections"]["get"].description`).
Limitations: "This API is blocked for an item with a protected sensitivity label, unless the caller has the usage rights to delete the sensitivity label." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/connections"]["get"].description`)
Default error codes: "ItemNotFound - Indicates that the server cannot find the requested item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/connections"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/list-item-connections

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Optional query parameter `continuationToken` for paging.
Response schema `ItemConnections` returns a `value` array of `ItemConnection` (id, displayName, gatewayId, connectivityType, connectionDetails with `type` and `path`), plus `continuationToken`/`continuationUri`.
`connectivityType` enumeration includes ShareableCloud, PersonalCloud, OnPremisesGateway, OnPremisesGatewayPersonal, VirtualNetworkGateway, StreamingVirtualNetworkGateway, Automatic, None.

## Service behaviour

Neither the pinned spec copy nor the reference page above says which item types this operation
serves: the only error code either names is `ItemNotFound`, and the only limitation is the one on
protected sensitivity labels. On 2026-11-27 (UTC), in a development tenant, this operation was
called for a paginated report (item type `PaginatedReport`) with the workspace ID and the item
ID in the path. Fabric answered 400 with `errorCode` `OperationNotSupportedForItem`, the message
`Operation not supported for requested item` and `isRetriable` `false`. That is one refusal for
one item type; no other item type was tried, and nothing here says which types are served.
PowerBI 211 (`Reports_GetDatasourcesInGroup`) is the read its spec record gives for a paginated
report's data sources; it was not called in that session.
