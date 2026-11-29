---
plane: Fabric
spotultra_id: "457"
operation_id: Items_ListMirroredDatabases
capability: mirroring/mirrored-database/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredDatabases
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 457 — Items_ListMirroredDatabases

## Use this when

- I want to see every mirrored database that exists in a given workspace.
- I need to find a mirrored database's ID before I can look up, change, or remove it.
- I'm auditing a workspace to understand what data mirroring has already been set up.
- I want to check just one folder's mirrored databases rather than the whole workspace.
- I'm building an inventory or report of the mirrored databases across a workspace.
- I need to page through a workspace's full set of mirrored databases when there are more than fit in one response.
