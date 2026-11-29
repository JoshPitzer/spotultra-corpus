---
plane: Fabric
spotultra_id: "489"
operation_id: Items_ListMountedDataFactories
capability: data-factory/mounted-data-factory/list
method: GET
path: /v1/workspaces/{workspaceId}/mountedDataFactories
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 489 — Items_ListMountedDataFactories

## Use this when

- You want to see every mounted data factory that currently exists in a given workspace.
- You need to check whether a particular workspace already has any Azure Data Factory instances mounted into it before deciding to mount another.
- You are building an inventory or audit of all mounted data factories across the folders of a workspace, and want the full recursive listing.
- You want to look inside just one folder of a workspace to see which mounted data factories live there, without pulling in items from nested folders.
- You are paging through a large workspace's mounted data factories and need the next batch of results using a continuation token.
- You want to confirm the display names, descriptions, or sensitivity labels currently set on the mounted data factories in a workspace, as a first step before drilling into an individual one.
