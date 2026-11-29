---
plane: Fabric
spotultra_id: "550"
operation_id: Items_DeleteOrgApp
capability: apps/org-apps/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 550 — Items_DeleteOrgApp

## 1. Decommissioning a retired application

A team has retired an application that was packaged as an OrgApp, and it should no longer be visible or usable in the workspace. Deleting the OrgApp by its ID removes it from the workspace for good.

## 2. Cleaning up a test or duplicate OrgApp

Someone created a test OrgApp while iterating on an application definition, and now the workspace has leftover items cluttering it. Deleting the unneeded OrgApp keeps the workspace's item list accurate.

## 3. Removing an OrgApp identified during a workspace review

A workspace review turns up an OrgApp with an out-of-date or unauthorized definition that shouldn't remain. Once its ID is known, deleting the OrgApp removes it from the workspace outright.
