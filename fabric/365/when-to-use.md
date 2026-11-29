---
plane: Fabric
spotultra_id: "365"
operation_id: Items_GetItemDefinition
capability: fabric-items/item/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 365 — Items_GetItemDefinition

## Use this when

- Someone wants to back up the full content of an item before making changes to it.
- Someone wants to copy an item's exact content into another workspace or environment.
- Someone is building a source-control workflow and needs to pull an item's underlying files to check them into a repository.
- Someone wants to inspect the actual files and structure that make up an item, not just its name or type.
- Someone needs to retrieve a specific definition format for an item that supports more than one.
