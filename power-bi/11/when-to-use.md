---
plane: PowerBI
spotultra_id: "11"
operation_id: Capacities_UnassignWorkspacesFromCapacity
capability: capacities/workspace-assignment/unassign
method: POST
path: /v1.0/myorg/admin/capacities/UnassignWorkspaces
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 11 — Capacities_UnassignWorkspacesFromCapacity

## Use this when

- A Premium capacity is being decommissioned and every workspace on it needs to move back to shared capacity before the capacity is deleted.
- A workspace was assigned to the wrong Premium capacity and needs to be reverted to shared capacity as a first step before reassigning it correctly.
- A tenant is reducing Premium spend and wants to move a batch of workspaces off dedicated capacity and back onto the shared/default tier.
- A Fabric administrator is cleaning up capacity assignments across the tenant and needs to bulk-revert a list of workspace IDs to shared capacity in one call.
- A trial or temporary Premium capacity is expiring and its workspaces must be moved off it before it stops serving requests.
