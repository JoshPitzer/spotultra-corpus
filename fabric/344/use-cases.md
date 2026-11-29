---
plane: Fabric
spotultra_id: "344"
operation_id: Items_CreateItem
capability: fabric-items/item/create
method: POST
path: /v1/workspaces/{workspaceId}/items
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 344 — Items_CreateItem

## 1. Standing up a new Lakehouse for a project

A data engineer starting a new project needs a Lakehouse to land data into. They call this operation with a display name and type `Lakehouse`, optionally into a project-specific folder, so the item exists and is ready to receive data.

## 2. Recreating an item from a saved definition

Someone migrating content between workspaces or environments has a saved item definition and wants to recreate that exact item elsewhere. They call this operation supplying `definition` with the saved parts so the new item is created with that content already in place.

## 3. Programmatically provisioning a set of workspace items

A person automating workspace setup for a new team wants to create several items — a Lakehouse, a Notebook, an Environment — without using the UI for each one. They call this operation once per item as part of a setup script.
