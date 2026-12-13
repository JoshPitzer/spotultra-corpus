---
plane: OneLake
spotultra_id: "85"
operation_id: Container_ListBlobs
capability: onelake/storage-blob/container-list-blobs
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---

# OneLake 85 — Container_ListBlobs

## Use this when

- I want every file under a lakehouse folder, at all depths, with a Blob Storage client.
- My code already calls Azure Blob "list blobs" without a delimiter and I want it to work against OneLake.
- I need an inventory of an item's files with their sizes and last-modified times in one listing.
- I know the item id and want to find a file somewhere below one of its folders.
