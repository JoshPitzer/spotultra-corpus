---
plane: Fabric
spotultra_id: "365"
operation_id: Items_GetItemDefinition
capability: fabric-items/item/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 365 — Items_GetItemDefinition

## 1. Backing up an item before a risky change

Someone is about to make a significant change to a report and wants a safety net first. They call this operation to pull the item's full definition and save it aside before proceeding.

## 2. Copying an item's content to another workspace

A person wants to recreate an existing item, with all its content, in a different workspace. They call this operation to retrieve the source item's definition, which they then supply when creating the new item elsewhere.

## 3. Checking an item's content into source control

A team practicing source-controlled development for their Fabric items wants to pull the current definition of a Notebook and commit it to a repository. They call this operation to retrieve the item's parts for that check-in.
