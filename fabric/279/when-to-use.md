---
plane: Fabric
spotultra_id: "279"
operation_id: Items_CreateEventhouse
capability: eventhouse/eventhouse/create
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 279 — Items_CreateEventhouse

## Use this when

- You need to stand up a new place to ingest and query real-time data in a workspace.
- You're setting up a fresh eventhouse and want to give it a display name and description right away.
- You want to create an eventhouse inside a specific folder rather than at the workspace root.
- You need to create an eventhouse with a particular minimum consumption level set from the start.
- You're recreating an eventhouse from a previously exported definition into a new workspace.
- You want to apply a sensitivity label to an eventhouse at the moment it's created.
