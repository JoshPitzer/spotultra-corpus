---
plane: PowerBI
spotultra_id: "30"
operation_id: Groups_UpdateGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/update
method: PATCH
path: /v1.0/myorg/admin/groups/{groupId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 30 — Groups_UpdateGroupAsAdmin

## 1. Assigning a Log Analytics workspace for diagnostics

A tenant administrator wants a Premium-capacity workspace's diagnostic logs to flow into a particular Log Analytics resource. This operation, called with the target subscription, resource group, and resource name in `logAnalyticsWorkspace`, assigns that Log Analytics workspace to the target workspace.

## 2. Enforcing a workspace naming convention

An administrator has identified a workspace whose name doesn't match the organization's naming standard and needs it renamed and given an updated description. This operation updates the workspace's `name` and `description` fields directly.

## 3. Removing a Log Analytics assignment

An administrator is decommissioning a Log Analytics resource and needs to detach it from the workspace it was assigned to first. Calling this operation with `logAnalyticsWorkspace` explicitly set to null removes the assignment.
