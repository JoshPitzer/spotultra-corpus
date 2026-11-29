---
plane: Fabric
spotultra_id: "386"
operation_id: Items_CreateKQLDashboard
capability: kql/kql-dashboard/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 386 — Items_CreateKQLDashboard

## Commonly confused with

### Fabric 385 — Items_ListKQLDashboards

This sibling reads the set of KQL dashboards already in a workspace (GET) rather than creating a new one.

Choose fabric 385 when: the goal is to see which KQL dashboards already exist in the workspace.
Choose this operation when: a new KQL dashboard needs to be brought into existence.

### Fabric 387 — Items_DeleteKQLDashboard

This sibling removes an existing KQL dashboard from the workspace (DELETE) rather than creating one.

Choose fabric 387 when: an existing KQL dashboard needs to be removed.
Choose this operation when: a new KQL dashboard needs to be added to the workspace.

### Fabric 388 — Items_GetKQLDashboard

This sibling retrieves the properties of one existing, already-identified KQL dashboard (GET) rather than creating a new item.

Choose fabric 388 when: the properties of a KQL dashboard that already exists are needed.
Choose this operation when: the dashboard doesn't exist yet and needs to be created.

### Fabric 389 — Items_UpdateKQLDashboard

This sibling changes the display name or description of an existing KQL dashboard (PATCH) rather than creating a new one.

Choose fabric 389 when: an already-existing KQL dashboard's name or description needs to change.
Choose this operation when: the dashboard doesn't exist yet.

### Fabric 390 — Items_GetKQLDashboardDefinition

This sibling retrieves the full definition payload of an existing KQL dashboard rather than creating a new item.

Choose fabric 390 when: the internal content of an already-existing KQL dashboard needs to be read.
Choose this operation when: a KQL dashboard, optionally with its full definition supplied inline, needs to be created for the first time.

### Fabric 391 — Items_UpdateKQLDashboardDefinition

This sibling overwrites the full definition payload of an existing KQL dashboard rather than creating a new item.

Choose fabric 391 when: an already-existing KQL dashboard's internal content needs to be replaced.
Choose this operation when: no KQL dashboard exists yet at all and one needs to be created, optionally with an initial definition.
