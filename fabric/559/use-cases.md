---
plane: Fabric
spotultra_id: "559"
operation_id: Items_ListReflexes
capability: reflexes/reflex/list
method: GET
path: /v1/workspaces/{workspaceId}/reflexes
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 559 — Items_ListReflexes

## 1. Building an inventory of a workspace's alerting items

A workspace administrator wants to know how many Data Activator alerting items exist in a workspace before an audit or cleanup. Listing the workspace's Reflex items gives the full set, including each item's display name and description, without having to open every item individually.

## 2. Finding a Reflex item's ID before working with it further

A script needs to update or inspect a specific Reflex item but only knows its display name, not its ID. Listing the workspace's Reflex items lets the script find the matching entry and read off its `id` for the next call.

## 3. Auditing which folder a set of Reflex items lives in

A team reorganizing a workspace's folder structure wants to confirm which Reflex items currently sit in a particular folder. Listing Reflex items scoped to that `rootFolderId` shows exactly which items are there, with `recursive` set to control whether nested subfolders are included.
