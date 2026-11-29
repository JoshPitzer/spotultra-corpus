---
plane: Fabric
spotultra_id: "508"
operation_id: Items_ListNotebooks
capability: notebook/notebook/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 508 — Items_ListNotebooks

## Use this when

- You want to see every notebook that exists in a specific Fabric workspace.
- You need to find a notebook's ID by browsing the workspace's notebooks rather than already knowing it.
- You're building a workspace inventory or dashboard and need the current set of notebooks, their descriptions, and their sensitivity labels.
- You want to check only the notebooks in one particular folder of a workspace, without pulling in notebooks from nested subfolders.
- You want to check only the notebooks directly inside a specific folder, ignoring notebooks that live in that folder's own subfolders.
- You're paging through a large workspace's notebooks using a continuation token to retrieve the full set.
- You're auditing which notebooks in a workspace carry which tags or sensitivity labels.
