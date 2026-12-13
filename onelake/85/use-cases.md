---
plane: OneLake
spotultra_id: "85"
operation_id: Container_ListBlobs
capability: onelake/storage-blob/container-list-blobs
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 85 — Container_ListBlobs

## 1. Inventory a lakehouse folder with a Blob client

A data engineer needs every file under a lakehouse's `Files/landing` folder. Their Blob-based script calls onelake/85 with `prefix` set to `{itemId}/Files/landing/` and `maxresults=1000`, follows each `NextMarker` with `marker`, and totals `Content-Length` per subfolder.

## 2. Find the item id first, then list it

An agent knows only the workspace. It lists the workspace's items with onelake/73 (`delimiter=/`), takes the lakehouse's id from the returned prefixes, and then calls onelake/85 with `prefix` set to `{itemId}/Files/` to list all its files.

## 3. Check the newest file before reading it

A job lists an item's `Files/exports/` folder recursively with onelake/85, picks the entry with the latest `Last-Modified`, and downloads it with onelake/43.
