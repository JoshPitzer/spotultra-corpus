---
plane: Fabric
spotultra_id: "635"
operation_id: Workspaces_UnassignFromCapacity
capability: workspaces-folders/capacity-assignment/unassign
method: POST
path: /v1/workspaces/{workspaceId}/unassignFromCapacity
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 635 — Workspaces_UnassignFromCapacity

## Use this when

- A specific, named workspace needs to be taken off its current capacity entirely, dropping back to shared resources.
- A capacity is being decommissioned or retired and its workspaces need to be released from it, one workspace at a time, by ID.
- A workspace is being reorganized between teams and its old capacity assignment must be cleared before a new one is set.
- An administrator needs to stop a specific workspace's items from consuming a capacity's compute resources without deleting the workspace itself.
- A workspace was assigned to the wrong capacity and the assignment needs to be removed as a first step before reassigning it correctly.
