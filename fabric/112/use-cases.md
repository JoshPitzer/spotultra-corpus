---
plane: Fabric
spotultra_id: "112"
operation_id: Workspaces_GetWorkspace
capability: tenant-inventory-audit/admin-workspaces/get
method: GET
path: /v1/admin/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 112 — Workspaces_GetWorkspace

## 1. Confirming a workspace's details during a tenant-wide investigation

A Fabric administrator, working from a tenant-wide workspace list or an alert that names a specific workspace id, needs to pull that one workspace's full details — its state, capacity, and domain — to complete an investigation. This operation returns exactly that record.

## 2. Checking a workspace's encryption status before a compliance sign-off

Before certifying a workspace as compliant with a customer-managed-key policy, an administrator needs to confirm its current CMK encryption status and key identifier. Retrieving the workspace by id returns its encryption details.

## 3. Verifying a workspace's properties without being a member

An administrator needs to check the current state or capacity assignment of a workspace they don't personally belong to, using their Fabric administrator rights rather than requesting workspace access. This operation retrieves that workspace's properties directly.
