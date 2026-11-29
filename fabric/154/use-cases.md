---
plane: Fabric
spotultra_id: "154"
operation_id: Workspaces_AssignToDomain
capability: workspaces-folders/domain-assignment/assign
method: POST
path: /v1/workspaces/{workspaceId}/assignToDomain
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 154 — Workspaces_AssignToDomain

## 1. Onboarding a new workspace into its business unit's domain

A finance team stands up a new Fabric workspace for a reporting project. A domain Admin already has a "Finance" domain configured with the tenant's finance governance policies. This operation assigns the new workspace's ID to the Finance domain's ID so the workspace immediately falls under that domain's structure.

## 2. Moving a workspace between domains during a reorganization

A workspace originally assigned to a regional domain needs to move to a newly created global domain after a company reorganization. A workspace admin or domain Admin calls this operation with the workspace's ID and the global domain's ID, and the workspace's domain membership changes to the new domain.

## 3. Bringing an existing, previously unassigned workspace under domain governance

A tenant has a workspace created before domains were adopted, so it currently has no domain. An administrator identifies the correct domain for it and calls this operation to establish that assignment for the first time, bringing the workspace under the domain's policies.
