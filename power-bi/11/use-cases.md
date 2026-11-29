---
plane: PowerBI
spotultra_id: "11"
operation_id: Capacities_UnassignWorkspacesFromCapacity
capability: capacities/workspace-assignment/unassign
method: POST
path: /v1.0/myorg/admin/capacities/UnassignWorkspaces
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 11 — Capacities_UnassignWorkspacesFromCapacity

## 1. Decommissioning a Premium capacity

A Fabric administrator is retiring a Premium capacity that is no longer needed. Before the capacity can be deleted, every workspace still assigned to it must be moved off. This operation reverts all of those workspaces to shared capacity in one call, clearing the capacity for removal.

## 2. Cutting Premium costs

Finance has asked the tenant to reduce Premium spend. A Fabric administrator identifies a set of low-usage workspaces on a dedicated capacity and unassigns them, moving them back to the shared, non-Premium tier so the capacity can be downsized or dropped.

## 3. Undoing an incorrect capacity assignment

A batch of workspaces was accidentally assigned to the wrong Premium capacity. A Fabric administrator unassigns them back to shared capacity first, giving a clean starting point before reassigning them to the correct capacity.
