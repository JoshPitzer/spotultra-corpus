---
plane: PowerBI
spotultra_id: "10"
operation_id: Capacities_AssignWorkspacesToCapacity
capability: capacities/workspace-assignment/assign
method: POST
path: /v1.0/myorg/admin/capacities/AssignWorkspaces
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 10 — Capacities_AssignWorkspacesToCapacity

## Commonly confused with

### PowerBI 11 — Capacities_UnassignWorkspacesFromCapacity

This sibling moves workspaces off Premium capacity entirely, reverting them to shared or default capacity; it takes only a list of workspace IDs to unassign, with no target capacity.

Choose PowerBI 11 when: workspaces currently on a Premium capacity need to be moved back to shared/default capacity.
Choose this operation when: workspaces need to be moved onto a specific target Premium capacity.
