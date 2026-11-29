---
plane: Fabric
spotultra_id: "391"
operation_id: Items_UpdateKQLDashboardDefinition
capability: kql/kql-dashboard/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 391 — Items_UpdateKQLDashboardDefinition

## Use this when

- You want to replace a dashboard's tiles, queries, or pages with a newly built version.
- You've edited a dashboard's definition outside the workspace and want to push those changes back in.
- You're restoring a dashboard from a previously saved definition after an unwanted change.
- You want to deploy a dashboard definition from source control or a CI/CD pipeline into a workspace.
- You're rolling out a standardized dashboard layout across dashboards that already exist.
- You want the dashboard's metadata, such as its display name, updated from the `.platform` file at the same time its content is replaced.
