---
plane: Fabric
spotultra_id: "559"
operation_id: Items_ListReflexes
capability: reflexes/reflex/list
method: GET
path: /v1/workspaces/{workspaceId}/reflexes
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 559 — Items_ListReflexes

## Use this when

- You need to see every Reflex (Data Activator) item that exists in a specific workspace.
- You want to check which Reflex items live in a particular folder of a workspace, optionally including its nested subfolders.
- You're building an inventory or catalog of a workspace's Reflex items before deciding which one to inspect further.
- You need to page through a workspace's Reflex items because there are too many to return in one call.
- You want each Reflex item's basic properties — its ID, display name, description, folder, tags, or sensitivity label — without opening any one item individually.
