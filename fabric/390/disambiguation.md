---
plane: Fabric
spotultra_id: "390"
operation_id: Items_GetKQLDashboardDefinition
capability: kql/kql-dashboard/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 390 — Items_GetKQLDashboardDefinition

## Commonly confused with

### Fabric 385 — Items_ListKQLDashboards

This sibling lists all the KQL dashboards in a workspace with basic properties (GET), not the detailed internal content of one dashboard.

Choose fabric 385 when: the goal is to see which dashboards exist in the workspace, with only their basic properties.
Choose this operation when: one specific dashboard's full internal definition — tiles, queries, pages — needs to be retrieved.

### Fabric 386 — Items_CreateKQLDashboard

This sibling creates a brand new KQL dashboard (POST), rather than reading the definition of one that already exists.

Choose fabric 386 when: the dashboard doesn't exist yet.
Choose this operation when: an existing dashboard's full definition needs to be read.

### Fabric 387 — Items_DeleteKQLDashboard

This sibling removes an existing KQL dashboard (DELETE) rather than reading its content.

Choose fabric 387 when: the dashboard should no longer exist afterward.
Choose this operation when: the dashboard's internal content needs to be inspected, and the dashboard should remain untouched.

### Fabric 388 — Items_GetKQLDashboard

This sibling retrieves only a dashboard's basic properties — name, description, folder, tags (GET) — not its internal tiles, queries, or pages.

Choose fabric 388 when: only the dashboard's name, description, or other basic metadata is needed.
Choose this operation when: the dashboard's full internal content — tiles, queries, pages — needs to be retrieved.

### Fabric 389 — Items_UpdateKQLDashboard

This sibling changes a dashboard's display name or description (PATCH), not its internal content, and does not read anything back.

Choose fabric 389 when: a dashboard's name or description needs to change.
Choose this operation when: the goal is to read a dashboard's internal content, not to change its name or description.

### Fabric 391 — Items_UpdateKQLDashboardDefinition

This sibling overwrites a dashboard's full internal definition (POST updateDefinition) rather than reading the existing one.

Choose fabric 391 when: the dashboard's internal content needs to be replaced with a new definition.
Choose this operation when: the dashboard's current internal content needs to be read, not changed.
