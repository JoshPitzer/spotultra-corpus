---
plane: Fabric
spotultra_id: "353"
operation_id: Items_ListItemConnections
capability: fabric-items/item/list-connections
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/connections
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 353 — Items_ListItemConnections

## Use this when

- Someone wants to know which external data sources a specific item depends on.
- Someone is troubleshooting a broken data refresh and needs to see which gateway or connection an item is using.
- Someone is auditing an item's dependencies before moving it or changing its permissions.
- Someone wants to confirm whether an item is using an on-premises gateway, a cloud connection, or an automatic connection.
- Someone is inventorying every connection tied to an item that has many, and needs to page through the full list.
- Not for a paginated report (item type `PaginatedReport`, an RDL report): Fabric answered this operation with HTTP 400 `OperationNotSupportedForItem` for one. To see which data sources a paginated report in a workspace uses, call PowerBI 211 (`Reports_GetDatasourcesInGroup`) with the workspace ID as `groupId` and the report ID as `reportId`.
