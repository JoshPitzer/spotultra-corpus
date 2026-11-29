---
plane: Fabric
spotultra_id: "285"
operation_id: Items_ListEventstreams
capability: eventstream/eventstream/list
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 285 — Items_ListEventstreams

## Use this when

- I want to see every eventstream that exists in a workspace.
- I need to check whether an eventstream with a particular name already exists in a workspace before creating a new one.
- I'm building an inventory of the items in a workspace and need the eventstream entries.
- I know an eventstream lives somewhere in a workspace but don't have its ID and need to find it by browsing the list.
- I want to list only the eventstreams directly in a workspace's top-level folder, without descending into subfolders.
- I need to page through a workspace's eventstreams because there are more than fit in one response.
- I want to confirm how many eventstreams a workspace currently contains.
