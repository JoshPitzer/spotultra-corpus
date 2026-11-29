---
plane: Fabric
spotultra_id: "388"
operation_id: Items_GetKQLDashboard
capability: kql/kql-dashboard/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 388 — Items_GetKQLDashboard

## Commonly confused with

### Fabric 385 — Items_ListKQLDashboards

This sibling returns every KQL dashboard in a workspace (GET), rather than one specific already-identified dashboard.

Choose fabric 385 when: the ID of the dashboard isn't known yet, or the goal is to see the whole set of dashboards in the workspace.
Choose this operation when: a single KQL dashboard's ID is already known and only its properties are needed.

### Fabric 386 — Items_CreateKQLDashboard

This sibling creates a brand new KQL dashboard (POST) rather than reading an existing one.

Choose fabric 386 when: the dashboard doesn't exist yet and needs to be created.
Choose this operation when: the dashboard already exists and its current properties need to be read.

### Fabric 387 — Items_DeleteKQLDashboard

This sibling removes an existing KQL dashboard (DELETE) rather than reading its properties.

Choose fabric 387 when: the dashboard should no longer exist in the workspace afterward.
Choose this operation when: the dashboard should remain untouched and only its properties need to be read.

### Fabric 389 — Items_UpdateKQLDashboard

This sibling changes the display name or description of an existing KQL dashboard (PATCH) rather than reading it.

Choose fabric 389 when: a dashboard's name or description needs to change.
Choose this operation when: the dashboard's current properties need to be read without changing anything.

### Fabric 390 — Items_GetKQLDashboardDefinition

This sibling retrieves the full internal definition payload (tiles, queries, pages) of a KQL dashboard, not its basic properties.

Choose fabric 390 when: the detailed internal structure or content of a dashboard is needed, not just its name and metadata.
Choose this operation when: only the dashboard's basic properties — name, description, folder, tags, sensitivity label — are needed.

### Fabric 391 — Items_UpdateKQLDashboardDefinition

This sibling overwrites the full internal definition payload of a KQL dashboard rather than reading its properties.

Choose fabric 391 when: a dashboard's internal content needs to be replaced.
Choose this operation when: the goal is only to read a dashboard's current properties, not to change its content.
