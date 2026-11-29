---
plane: Fabric
spotultra_id: "278"
operation_id: Items_ListEventhouses
capability: eventhouse/eventhouse/list
method: GET
path: /v1/workspaces/{workspaceId}/eventhouses
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 278 — Items_ListEventhouses

## Use this when

- You want to see every eventhouse that exists in a given workspace before deciding which one to work with.
- You need to check whether an eventhouse with a particular name already exists in a workspace.
- You're building an inventory or catalog of the real-time data hosting items available in a workspace.
- You want to browse the eventhouses inside a specific folder of a workspace, including or excluding its subfolders.
- You need each eventhouse's query and ingestion service endpoints across a workspace without looking them up one at a time.
- You're auditing a workspace to confirm how many eventhouses it currently contains and what they're named.
