---
plane: Fabric
spotultra_id: "388"
operation_id: Items_GetKQLDashboard
capability: kql/kql-dashboard/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 388 — Items_GetKQLDashboard

## Use this when

- You already know a KQL dashboard's ID and want to see its current name, description, or other properties.
- You want to confirm a specific KQL dashboard still exists in a workspace.
- You need to check which folder or sensitivity label a specific dashboard currently has.
- You're verifying that a create or update you just performed on a dashboard actually took effect.
- You want a single dashboard's details without pulling a full list of every dashboard in the workspace.
- You're checking a dashboard's tags before deciding what to do with it next.
