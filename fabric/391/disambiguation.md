---
plane: Fabric
spotultra_id: "391"
operation_id: Items_UpdateKQLDashboardDefinition
capability: kql/kql-dashboard/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 391 — Items_UpdateKQLDashboardDefinition

## Commonly confused with

### Fabric 385 — Items_ListKQLDashboards

This sibling lists all the KQL dashboards in a workspace with basic properties (GET), not the internal content of one dashboard.

Choose fabric 385 when: the goal is to see which dashboards exist in the workspace.
Choose this operation when: one specific dashboard's internal content — tiles, queries, pages — needs to be replaced.

### Fabric 386 — Items_CreateKQLDashboard

This sibling creates a brand new KQL dashboard (POST) rather than replacing the content of one that already exists.

Choose fabric 386 when: the dashboard doesn't exist yet and needs to be created, optionally with an initial definition.
Choose this operation when: the dashboard already exists and its content needs to be replaced.

### Fabric 387 — Items_DeleteKQLDashboard

This sibling removes an existing KQL dashboard (DELETE) rather than replacing its content.

Choose fabric 387 when: the dashboard should no longer exist afterward.
Choose this operation when: the dashboard should remain, with new content in place of the old.

### Fabric 388 — Items_GetKQLDashboard

This sibling retrieves only a dashboard's basic properties — name, description, folder, tags (GET) — not its internal content, and does not change anything.

Choose fabric 388 when: only the dashboard's name or other basic metadata is needed, and nothing should change.
Choose this operation when: the dashboard's internal content needs to be replaced with a new definition.

### Fabric 389 — Items_UpdateKQLDashboard

This sibling changes a dashboard's display name or description (PATCH), not its internal content.

Choose fabric 389 when: only the dashboard's name or description needs to change.
Choose this operation when: the dashboard's internal content — tiles, queries, pages — needs to be replaced.

### Fabric 390 — Items_GetKQLDashboardDefinition

This sibling reads a dashboard's existing full definition (POST getDefinition) rather than replacing it.

Choose fabric 390 when: the dashboard's current internal content needs to be read, not changed.
Choose this operation when: the dashboard's internal content needs to be replaced with a new definition.
