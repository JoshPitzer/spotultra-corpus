---
plane: Fabric
spotultra_id: "385"
operation_id: Items_ListKQLDashboards
capability: kql/kql-dashboard/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDashboards
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 385 — Items_ListKQLDashboards

## Commonly confused with

### Fabric 386 — Items_CreateKQLDashboard

This sibling creates a brand new KQL dashboard in the workspace (POST) rather than reading existing ones.

Choose fabric 386 when: the goal is to bring a new KQL dashboard into existence in the workspace.
Choose this operation when: the goal is to see the KQL dashboards that already exist in the workspace.

### Fabric 387 — Items_DeleteKQLDashboard

This sibling permanently or soft-deletes one specific, already-known KQL dashboard (DELETE) rather than enumerating dashboards.

Choose fabric 387 when: a specific KQL dashboard, already identified by ID, needs to be removed from the workspace.
Choose this operation when: the goal is to discover which KQL dashboards exist, including finding an ID to act on later.

### Fabric 388 — Items_GetKQLDashboard

This sibling retrieves the properties of one specific, already-known KQL dashboard by ID (GET), not the whole workspace's set.

Choose fabric 388 when: the ID of a single KQL dashboard is already known and its current properties are needed.
Choose this operation when: the ID isn't known yet, or the goal is to see all KQL dashboards in the workspace at once.

### Fabric 389 — Items_UpdateKQLDashboard

This sibling changes the display name or description of one specific, already-known KQL dashboard (PATCH) rather than reading the set of dashboards.

Choose fabric 389 when: a specific KQL dashboard's name or description needs to change.
Choose this operation when: the goal is only to see what KQL dashboards exist, not to change any of them.

### Fabric 390 — Items_GetKQLDashboardDefinition

This sibling retrieves the full internal definition payload (tiles, queries, pages) of one specific KQL dashboard, not the list of dashboards in the workspace.

Choose fabric 390 when: the detailed structure or content of one already-identified KQL dashboard is needed.
Choose this operation when: only the set of dashboards and their basic properties (name, description, tags) is needed, not any single dashboard's internal content.

### Fabric 391 — Items_UpdateKQLDashboardDefinition

This sibling overwrites the full internal definition payload of one specific KQL dashboard, not the list of dashboards in the workspace.

Choose fabric 391 when: the internal structure or content of one already-identified KQL dashboard needs to be replaced.
Choose this operation when: the goal is only to enumerate the KQL dashboards present in a workspace, not to modify any of them.
