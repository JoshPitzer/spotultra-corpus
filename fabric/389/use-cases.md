---
plane: Fabric
spotultra_id: "389"
operation_id: Items_UpdateKQLDashboard
capability: kql/kql-dashboard/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 389 — Items_UpdateKQLDashboard

## 1. Renaming a dashboard after a team reorganization

A dashboard was named after a project that has since been renamed, and the display name no longer matches. Updating the KQL dashboard's `displayName` brings it in line with the new project name without touching anything else about the dashboard.

## 2. Clarifying what a dashboard monitors

A dashboard's description is outdated or missing detail about what it actually tracks. Updating the KQL dashboard's `description` gives future viewers a clearer sense of its purpose.

## 3. Standardizing dashboard naming across a workspace

A workspace administrator is applying a consistent naming convention to all dashboards in a workspace. Updating each KQL dashboard's `displayName` in turn brings every dashboard's name in line with the new standard.
