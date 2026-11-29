---
plane: Fabric
spotultra_id: "435"
operation_id: Items_GetMap
capability: maps/map/get
method: GET
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 435 — Items_GetMap

## 1. Confirming a Map's details before sharing it

A user wants to double-check a Map's current display name and description before sending its ID to a colleague. Retrieving the Map by ID returns those properties directly.

## 2. Verifying a Map still exists after a workspace reorganization

After moving items between folders, someone wants to confirm a specific Map is still present and see which folder it now belongs to. Getting the Map by ID returns its current `folderId`.

## 3. Checking a Map's sensitivity label before granting access

Before sharing a Map with another team, a caller wants to confirm whether it carries a sensitivity label and which one. Retrieving the Map's properties surfaces its `sensitivityLabel`.
