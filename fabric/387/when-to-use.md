---
plane: Fabric
spotultra_id: "387"
operation_id: Items_DeleteKQLDashboard
capability: kql/kql-dashboard/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 387 — Items_DeleteKQLDashboard

## Use this when

- You want to remove a KQL dashboard that's no longer needed from a workspace.
- You're cleaning up test or draft dashboards after they've served their purpose.
- You want a dashboard permanently and unrecoverably erased, not just soft-removed.
- You want a dashboard soft-deleted so it can potentially be recovered later, rather than destroyed outright.
- You're decommissioning a workspace's dashboards as part of retiring a project or environment.
- You already know the exact KQL dashboard, by ID, that needs to be taken out of the workspace.
