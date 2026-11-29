---
plane: Fabric
spotultra_id: "383"
operation_id: Items_UpdateItemDefinition
capability: fabric-items/item/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 383 — Items_UpdateItemDefinition

## Use this when

- Someone wants to replace an item's content entirely with a new version, such as after editing it outside of Fabric.
- Someone is restoring an item's content from a definition backed up earlier.
- Someone is deploying content from source control or a build pipeline and needs to push the latest definition into an existing item.
- Someone wants an item's metadata refreshed from its `.platform` file as part of updating its definition.
