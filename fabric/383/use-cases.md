---
plane: Fabric
spotultra_id: "383"
operation_id: Items_UpdateItemDefinition
capability: fabric-items/item/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 383 — Items_UpdateItemDefinition

## 1. Deploying updated content from a build pipeline

A team edits a report's definition outside of Fabric as part of a CI/CD process and needs to push the new version into the live item. Their pipeline calls this operation with the updated definition parts to apply the change.

## 2. Restoring an item from a saved backup

An item was accidentally broken by a bad manual edit, and someone has a definition backup taken earlier. They call this operation with the backed-up definition to restore the item to its previous working state.

## 3. Refreshing an item's metadata alongside its content

Someone updating a Notebook's content also wants its metadata brought in line with the accompanying `.platform` file. They call this operation with `updateMetadata=true` so both the content and the metadata update together.
