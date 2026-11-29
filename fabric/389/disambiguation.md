---
plane: Fabric
spotultra_id: "389"
operation_id: Items_UpdateKQLDashboard
capability: kql/kql-dashboard/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 389 — Items_UpdateKQLDashboard

## Commonly confused with

### Fabric 385 — Items_ListKQLDashboards

This sibling reads the set of KQL dashboards in a workspace (GET) rather than changing one.

Choose fabric 385 when: the goal is only to see which dashboards exist, for example to find the ID of the one to update.
Choose this operation when: a specific dashboard's name or description needs to change.

### Fabric 386 — Items_CreateKQLDashboard

This sibling creates a brand new KQL dashboard (POST) rather than modifying an existing one.

Choose fabric 386 when: the dashboard doesn't exist yet.
Choose this operation when: the dashboard already exists and its name or description needs to change.

### Fabric 387 — Items_DeleteKQLDashboard

This sibling removes an existing KQL dashboard (DELETE) rather than modifying its properties.

Choose fabric 387 when: the dashboard should no longer exist afterward.
Choose this operation when: the dashboard should remain, just with a different name or description.

### Fabric 388 — Items_GetKQLDashboard

This sibling reads a KQL dashboard's properties (GET) without changing anything.

Choose fabric 388 when: the goal is only to see the dashboard's current properties.
Choose this operation when: the dashboard's display name or description needs to actually change.

### Fabric 390 — Items_GetKQLDashboardDefinition

This sibling retrieves the full internal definition payload (tiles, queries, pages) of a dashboard, not its display name or description.

Choose fabric 390 when: the dashboard's internal content needs to be read.
Choose this operation when: only the dashboard's display name or description needs to change, not its internal content.

### Fabric 391 — Items_UpdateKQLDashboardDefinition

This sibling overwrites the full internal definition payload (tiles, queries, pages) of a dashboard, not its display name or description.

Choose fabric 391 when: the dashboard's internal content, such as tiles or queries, needs to be replaced.
Choose this operation when: only the dashboard's display name or description needs to change.
