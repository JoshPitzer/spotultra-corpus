---
plane: PowerBI
spotultra_id: "11"
operation_id: Capacities_UnassignWorkspacesFromCapacity
capability: capacities/workspace-assignment/unassign
method: POST
path: /v1.0/myorg/admin/capacities/UnassignWorkspaces
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 11 — Capacities_UnassignWorkspacesFromCapacity

## Commonly confused with

### PowerBI 10 — Capacities_AssignWorkspacesToCapacity

Sibling 10 moves workspaces onto a named Premium capacity; this operation moves workspaces off a Premium capacity and back to shared capacity — the direction of the migration is the distinguishing rule.

Choose PowerBI 10 when: workspaces need to be placed onto a specific target Premium capacity.
Choose this operation when: workspaces need to be removed from their current Premium capacity and reverted to shared capacity.
