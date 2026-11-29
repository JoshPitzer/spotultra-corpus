---
plane: Fabric
spotultra_id: "391"
operation_id: Items_UpdateKQLDashboardDefinition
capability: kql/kql-dashboard/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 391 — Items_UpdateKQLDashboardDefinition

## 1. Pushing dashboard changes built outside the workspace

A developer has refined a dashboard's tiles and queries in a local editor or version-control system and wants those changes reflected in the live workspace item. Updating the KQL dashboard's definition replaces the existing content with the new version in one step.

## 2. Restoring a dashboard from a saved backup

A recent change accidentally broke a dashboard's layout, and a team wants to roll it back to a previously exported definition. Updating the KQL dashboard's definition with the earlier saved content restores the dashboard to its prior working state.

## 3. Rolling out a standardized dashboard template

An organization wants several existing dashboards across a workspace to follow the same standardized layout and query set. Updating each KQL dashboard's definition with the shared template content brings them all into alignment.
