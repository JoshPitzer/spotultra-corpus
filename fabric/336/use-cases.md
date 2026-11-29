---
plane: Fabric
spotultra_id: "336"
operation_id: Items_ListGraphQuerySets
capability: graph/graph-queryset/list
method: GET
path: /v1/workspaces/{workspaceId}/graphQuerySets
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 336 — Items_ListGraphQuerySets

## 1. Building a graph queryset selection list

A workspace administrator is building a menu that lets analysts pick which saved graph query to run next. Before showing the menu, the tool calls this operation to pull the current set of graph querysets in the workspace, including their display names and descriptions, so the picker always reflects what actually exists.

## 2. Checking for a name collision before creating a new graph queryset

Someone is about to create a new graph queryset and wants to avoid colliding with an existing name. They list the graph querysets already in the workspace first, scan the display names, and only proceed with creation once they've confirmed the name is free.

## 3. Auditing workspace contents folder by folder

A workspace owner wants to know exactly what graph querysets live inside one particular folder, without picking up items from nested subfolders further down the tree. They call this operation with `recursive` set to false and `rootFolderId` set to that folder, and get back just the items directly inside it.
