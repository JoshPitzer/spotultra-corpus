---
plane: Fabric
spotultra_id: "387"
operation_id: Items_DeleteKQLDashboard
capability: kql/kql-dashboard/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 387 — Items_DeleteKQLDashboard

## 1. Cleaning up an obsolete dashboard

A monitoring dashboard built for a project that has since wrapped up is cluttering the workspace. Deleting the KQL dashboard by its ID removes it from the workspace listing, tidying things up for the team.

## 2. Permanently removing a dashboard with sensitive content

A KQL dashboard was created by mistake with a sensitive display name and description, and the owner wants it gone with no chance of recovery. Deleting it with `hardDelete` set to true removes it permanently and unrecoverably.

## 3. Soft-deleting a dashboard as a safety net

A team wants to retire a dashboard they built for testing but isn't fully certain they won't need it again soon. Deleting it with the default soft-delete behavior removes it from active use while leaving open the possibility of recovery.
