---
plane: Fabric
spotultra_id: "635"
operation_id: Workspaces_UnassignFromCapacity
capability: workspaces-folders/capacity-assignment/unassign
method: POST
path: /v1/workspaces/{workspaceId}/unassignFromCapacity
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 635 — Workspaces_UnassignFromCapacity

## 1. Decommissioning a capacity and releasing its workspaces

A capacity is being retired at the end of a billing period. Before deleting it, an administrator unassigns each workspace still attached to it, by workspace ID, so those workspaces drop back to shared resources instead of being left pointing at a capacity that no longer exists.

## 2. Correcting a workspace assigned to the wrong capacity

A workspace was mistakenly assigned to a capacity meant for a different team. An administrator unassigns it first, clearing the current assignment, before assigning it to the correct capacity.

## 3. Freeing up capacity headroom by removing a low-priority workspace

A capacity is nearing its resource limits and a workspace running on it is no longer a priority for dedicated resources. Unassigning that specific workspace by ID frees up headroom on the capacity for higher-priority workloads.
