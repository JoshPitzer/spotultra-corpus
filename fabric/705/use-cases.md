---
plane: Fabric
spotultra_id: "705"
operation_id: Items_ListDatamarts
capability: datamarts/datamarts/list-datamarts
method: GET
path: /v1/workspaces/{workspaceId}/datamarts
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 705 — Items_ListDatamarts

## 1. Inventorying a workspace's datamarts

A workspace administrator lists all datamarts in a workspace to build an inventory of
self-service data marts before a governance review.

## 2. Finding a datamart's ID by name

An automation script lists datamarts, filtered to a specific folder with `rootFolderId`, to
resolve a datamart's ID from its display name before calling a downstream operation that
requires the ID.
