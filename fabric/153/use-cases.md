---
plane: Fabric
spotultra_id: "153"
operation_id: Workspaces_AssignToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1/workspaces/{workspaceId}/assignToCapacity
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 153 — Workspaces_AssignToCapacity

## 1. Onboarding a workspace with Fabric items onto a compatible capacity

A team has been building Lakehouses and Data Pipelines in a workspace that's still on shared or trial resources. A capacity Admin assigns that workspace, by its ID, to the team's Fabric capacity so the items have the compute resources they need.

## 2. Moving a workspace between capacities during a reorganization

A workspace administrator needs to move a specific workspace off a capacity that's being decommissioned and onto a replacement capacity. Calling this operation with the workspace ID and the new capacity ID requests that move directly.

## 3. Standardizing a newly created workspace onto a governed capacity

An administrator has just created a workspace for a new project and wants it running on the organization's approved capacity rather than left unassigned. Assigning it explicitly by ID puts it on the intended capacity from the start.
