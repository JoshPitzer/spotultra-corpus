---
plane: Fabric
spotultra_id: "236"
operation_id: Items_ListDigitalTwinBuilders
capability: ontologies/digital-twin-builder/list
method: GET
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 236 — Items_ListDigitalTwinBuilders

## 1. Checking whether an ontology already exists before building a new one

A data modeler is about to start a new digital twin project for a manufacturing site and wants to avoid duplicating work. Listing the Digital Twin Builder items in the target workspace shows whether an ontology for that site already exists before any new item is created.

## 2. Finding an item's ID to use in follow-up calls

An engineer knows the display name of a Digital Twin Builder item but not its ID, which is needed to read or modify it further. Listing the workspace's Digital Twin Builder items returns each item's `id` alongside its `displayName`, making it possible to match the name to the ID.

## 3. Building an inventory of ontology items across a workspace

A platform administrator wants a governance report of every Digital Twin Builder item in a workspace, including items tucked away in subfolders. Listing with `recursive` set to include nested folders, and paging through `continuationToken` as needed, produces the complete inventory.
