---
plane: Fabric
spotultra_id: "353"
operation_id: Items_ListItemConnections
capability: fabric-items/item/list-connections
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/connections
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 353 — Items_ListItemConnections

## 1. Troubleshooting a failed data refresh

A semantic model's scheduled refresh is failing, and someone needs to check which connection or gateway it's using to see if that's the source of the problem. They call this operation to list the item's current connections.

## 2. Auditing dependencies before a migration

Someone planning to move an item to a different workspace wants to know what external data sources it depends on first, so nothing breaks after the move. They call this operation to see the full list of connections tied to the item.

## 3. Confirming a gateway is correctly attached

An administrator just configured an on-premises gateway for a dataflow and wants to confirm it's actually attached correctly. They call this operation to verify the connection's connectivity type and details.
