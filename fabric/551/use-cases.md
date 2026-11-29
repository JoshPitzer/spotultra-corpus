---
plane: Fabric
spotultra_id: "551"
operation_id: Items_GetOrgApp
capability: apps/org-apps/get
method: GET
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 551 — Items_GetOrgApp

## 1. Confirming an OrgApp's current details before acting on it

Someone has an OrgApp's ID from a prior listing and wants to confirm its display name, description, and folder before making a change. Getting the OrgApp by ID returns its current state in one call.

## 2. Checking an OrgApp's sensitivity label

A compliance check needs to know whether a specific OrgApp carries a sensitivity label and, if so, which one. Retrieving the OrgApp by ID surfaces its `sensitivityLabel` field directly.

## 3. Finding an OrgApp's OneLake root path

An integration needs to know exactly where an OrgApp's content lives in OneLake. Getting the OrgApp by ID returns its `oneLakeRootPath` property.
