---
plane: Fabric
spotultra_id: "543"
operation_id: Items_DeleteOrgAppAudience
capability: apps/org-app-audiences/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 543 — Items_DeleteOrgAppAudience

## 1. Retiring an audience for a decommissioned org app

A contributor is shutting down an organizational app and no longer needs the audience defined for it. Deleting the OrgAppAudience by its ID removes it from the workspace for good.

## 2. Cleaning up a duplicate audience

After listing a workspace's OrgAppAudiences, someone notices two entries that were accidentally created for the same purpose. Deleting the extra one keeps the workspace tidy.

## 3. Removing an OrgAppAudience to stay under a workspace's item limit

A workspace is approaching its item quota and a contributor identifies an OrgAppAudience that's no longer needed. Deleting it frees up room for other items.
