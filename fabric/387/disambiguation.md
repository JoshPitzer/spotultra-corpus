---
plane: Fabric
spotultra_id: "387"
operation_id: Items_DeleteKQLDashboard
capability: kql/kql-dashboard/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 387 — Items_DeleteKQLDashboard

## Commonly confused with

### Fabric 385 — Items_ListKQLDashboards

This sibling reads the set of KQL dashboards in a workspace (GET) rather than removing one.

Choose fabric 385 when: the goal is to see which KQL dashboards exist, for example to find the ID of the one to delete.
Choose this operation when: a specific, already-identified KQL dashboard needs to be removed.

### Fabric 386 — Items_CreateKQLDashboard

This sibling adds a brand new KQL dashboard to the workspace (POST) rather than removing an existing one.

Choose fabric 386 when: a new KQL dashboard needs to be added.
Choose this operation when: an existing KQL dashboard needs to be taken away.

### Fabric 388 — Items_GetKQLDashboard

This sibling retrieves a specific KQL dashboard's properties (GET) without removing it.

Choose fabric 388 when: the goal is only to read a KQL dashboard's current properties, leaving it in place.
Choose this operation when: the KQL dashboard should no longer exist in the workspace afterward.

### Fabric 389 — Items_UpdateKQLDashboard

This sibling changes the display name or description of an existing KQL dashboard (PATCH) rather than removing it.

Choose fabric 389 when: a KQL dashboard's name or description needs to change but the dashboard itself should remain.
Choose this operation when: the dashboard itself should no longer exist afterward.

### Fabric 390 — Items_GetKQLDashboardDefinition

This sibling reads the full definition payload of a KQL dashboard rather than removing the dashboard.

Choose fabric 390 when: the internal content of a KQL dashboard needs to be inspected, and the dashboard should remain afterward.
Choose this operation when: the dashboard should be removed from the workspace, soft- or hard-deleted.

### Fabric 391 — Items_UpdateKQLDashboardDefinition

This sibling overwrites the internal definition of a KQL dashboard rather than removing the dashboard itself.

Choose fabric 391 when: the dashboard's tiles, queries, or pages need to change, but the dashboard item should still exist afterward.
Choose this operation when: the entire dashboard item needs to be removed, not just its content replaced.
