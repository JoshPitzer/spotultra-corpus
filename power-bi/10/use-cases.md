---
plane: PowerBI
spotultra_id: "10"
operation_id: Capacities_AssignWorkspacesToCapacity
capability: capacities/workspace-assignment/assign
method: POST
path: /v1.0/myorg/admin/capacities/AssignWorkspaces
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 10 — Capacities_AssignWorkspacesToCapacity

## 1. Migrating a department's workspaces onto a new Premium capacity

A tenant admin has provisioned a new Premium capacity for the finance department and needs to move all of finance's existing workspaces onto it in one action, rather than reassigning each workspace individually.

## 2. Onboarding new workspaces onto an existing capacity

A tenant admin is rolling out a batch of newly created workspaces for a project team and wants all of them placed on the team's designated Premium capacity as part of setup.

## 3. Consolidating workspaces after a capacity reorganization

A tenant admin has decided to retire one Premium capacity and needs to move its workspaces onto a different, consolidated capacity, assigning them all to the new target capacity in a single request.
