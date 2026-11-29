---
plane: Fabric
spotultra_id: "271"
operation_id: Items_ListEventSchemaSets
capability: event-schema-sets/event-schema-set/list
method: GET
path: /v1/workspaces/{workspaceId}/eventSchemaSets
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 271 — Items_ListEventSchemaSets

## 1. Building an inventory of a workspace's event schema sets

A data engineer wants a full picture of the EventSchemaSets that already exist in a workspace before deciding whether to create a new one or reuse an existing one. Listing the workspace's EventSchemaSets returns their display names, descriptions, and IDs in one call.

## 2. Locating an EventSchemaSet's ID to use in another call

An automation script needs the ID of a specific EventSchemaSet to pass to a get, update, or delete call, but only knows the item by its display name. Listing the workspace's EventSchemaSets lets the script find the matching entry and read off its ID.

## 3. Auditing a folder's event schema sets after a reorganization

After items in a workspace are reorganized into folders, an administrator wants to confirm which EventSchemaSets landed in a particular folder. Listing the workspace's EventSchemaSets scoped to that folder, with or without nested subfolders, confirms the result.
