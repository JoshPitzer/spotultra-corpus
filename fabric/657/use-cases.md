---
plane: Fabric
spotultra_id: "657"
operation_id: Items_ListWarehouses
capability: warehouse/warehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouses
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 657 — Items_ListWarehouses

## 1. Finding a warehouse's ID before working with it

A data engineer knows a workspace by name but not the exact ID of the warehouse inside it that they need to query or update. Listing the warehouses in the workspace surfaces each warehouse's display name alongside its ID, letting the engineer identify the right one to target with a follow-up call.

## 2. Auditing what warehouses exist in a workspace

A workspace administrator wants to understand the current warehouse footprint in a workspace — how many warehouses exist, when each was created, and when each was last updated. Listing the warehouses gives a complete inventory with those details in one call, without having to check each item individually.

## 3. Populating a warehouse picker in a custom tool

A developer is building an internal tool that lets users choose which warehouse in a workspace they want to connect to. Listing the warehouses provides the display names and IDs needed to populate that selection list, optionally scoped to a specific folder within the workspace.
