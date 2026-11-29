---
plane: Fabric
spotultra_id: "353"
operation_id: Items_ListItemConnections
capability: fabric-items/item/list-connections
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/connections
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 353 — Items_ListItemConnections

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/connections` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the external data-source connections that a specific item is connected to — for example, the on-premises gateway, cloud, or virtual-network connections a semantic model or dataflow relies on to reach its data. It supports pagination for items with many connections. Fabric refuses it for some types of item; Limitations names a type and the operation to use instead.

## What it returns or changes

The response lists each connection's ID, display name, gateway ID (when relevant), connectivity type (such as `ShareableCloud`, `OnPremisesGateway`, `VirtualNetworkGateway`, or `Automatic`), and connection details including the connection's type and path. When more results remain, a `continuationToken` and `continuationUri` are returned for retrieving the next page.

## Who can call it and at what scope

Results are scoped to the single named item and its connections, not to the workspace or tenant as a whole. The caller must have *read and write* permissions for the item. The required delegated scope is the generic `Item.ReadWrite.All` or a type-specific scope such as `Notebook.ReadWrite.All`. Both user identities and service principals or managed identities are supported.

## Limitations

This operation is blocked for an item carrying a protected sensitivity label, unless the caller holds the usage rights needed to remove that label. The service also enforces a rate limit, returning a `Retry-After` header on `429` responses.

Not every item type is served. For a paginated report (item type `PaginatedReport`) Fabric answered HTTP 400 `OperationNotSupportedForItem`; list that report's data sources with PowerBI 211 (`Reports_GetDatasourcesInGroup`, `GET /v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources`), giving the workspace ID as `groupId` and the report ID as `reportId`. Microsoft's reference page for this operation does not say which item types it supports, so a refusal with that code for another type is possible; `evidence.md` records what was observed.
