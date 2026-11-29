---
plane: Fabric
spotultra_id: "278"
operation_id: Items_ListEventhouses
capability: eventhouse/eventhouse/list
method: GET
path: /v1/workspaces/{workspaceId}/eventhouses
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 278 — Items_ListEventhouses

## 1. Taking inventory of a workspace's real-time data items

A workspace administrator wants a complete picture of what eventhouses exist across their workspace before planning a reorganization. Listing eventhouses returns every item's name, ID, and endpoints in one pass, letting them see the full picture without opening each item individually.

## 2. Checking for a name collision before creating a new eventhouse

Someone is about to create a new eventhouse and wants to confirm no eventhouse with that display name already exists in the workspace. Listing the workspace's eventhouses first lets them check the existing names and avoid a naming conflict.

## 3. Finding an eventhouse's connection endpoints without knowing its ID

A person needs the query service URI for an eventhouse but only remembers its display name, not its ID. Listing the eventhouses in the workspace surfaces every item's `queryServiceUri` and `ingestionServiceUri` alongside its display name, so the right endpoint can be located by name.
