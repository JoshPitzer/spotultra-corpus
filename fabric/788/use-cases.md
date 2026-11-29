---
plane: Fabric
spotultra_id: "788"
operation_id: Items_ListShares
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 788 — Items_ListShares

## 1. Inventory of shares

A data owner calls this operation for the workspace, following `continuationToken` until no more pages come back, and reports each share's name, `shareStatus` and `shareVersion`.

## 2. Finding expired shares

A governance job lists shares with this operation and picks those whose `shareStatus` is `Expired`, then deletes them with fabric/743.

## 3. Listing shares in one folder

A team keeps its shares in a dedicated folder. They find the folder id with fabric/303 and call this operation with `rootFolderId` set to it and `recursive` false.
