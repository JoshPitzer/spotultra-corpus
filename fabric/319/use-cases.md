---
plane: Fabric
spotultra_id: "319"
operation_id: Items_ListGraphModels
capability: graph/graph-model/list
method: GET
path: /v1/workspaces/{workspaceId}/graphModels
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 319 — Items_ListGraphModels

## 1. Finding a graph model's ID to work with it further

A workspace member remembers creating a graph model a few weeks ago but doesn't have its ID handy. Listing the workspace's graph models surfaces the display names and IDs of every one present, letting them pick out the right item by name before performing the get, update, or query operation they actually need.

## 2. Building a workspace inventory of graph models

An analyst wants to know how many graph models exist across a workspace and its folders, along with their descriptions and sensitivity labels, to understand what graph-shaped data assets the team has accumulated. Listing the workspace, with the default recursive behavior, returns the full set in one pass.

## 3. Auditing a specific folder for existing graph models

A workspace is organized into folders by project, and someone wants to confirm which graph models live directly in one project folder without also seeing graph models from unrelated subfolders. Scoping the list to that `rootFolderId` with recursion turned off returns exactly the items in that folder.
