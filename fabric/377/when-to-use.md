---
plane: Fabric
spotultra_id: "377"
operation_id: OneLakeShortcuts_ListShortcuts
capability: onelake/shortcuts/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 377 — OneLakeShortcuts_ListShortcuts

## Use this when

- Someone wants to see every shortcut that has been set up inside a specific lakehouse or other Fabric item, including ones buried in subfolders.
- Someone is auditing a Fabric item to find out which external systems (S3 buckets, ADLS Gen2 accounts, Dataverse tables, and so on) it has shortcuts pointing at.
- Someone needs to confirm whether a shortcut with a particular name already exists in an item before deciding whether to create or update one.
- Someone wants to enumerate shortcuts under one specific folder inside the item, using a starting path, rather than the whole item.
- Someone is paging through a large number of shortcuts in an item and needs to continue from where the previous page left off.
- Someone needs an inventory of shortcut targets and their types as part of documenting or reviewing an item's data sources.
