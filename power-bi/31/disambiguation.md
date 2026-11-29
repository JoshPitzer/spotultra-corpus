---
plane: PowerBI
spotultra_id: "31"
operation_id: Dashboards_GetDashboardsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dashboards
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 31 — Dashboards_GetDashboardsInGroupAsAdmin

## Commonly confused with

### PowerBI 32 — Dataflows_GetDataflowsInGroupAsAdmin

Lists dataflows in a workspace, not dashboards.

Choose PowerBI 32 when: you need the dataflows configured in a specific workspace.
Choose this operation when: you need the dashboards in a specific workspace.

### PowerBI 33 — Dataflows_GetUpstreamDataflowsInGroupAsAdmin

Lists the upstream dataflows feeding one specific dataflow in a workspace, not the workspace's dashboards.

Choose PowerBI 33 when: you need to trace which dataflows a given dataflow depends on.
Choose this operation when: you need the dashboards in a workspace.

### PowerBI 34 — Datasets_GetDatasetsInGroupAsAdmin

Lists datasets in a workspace, not dashboards.

Choose PowerBI 34 when: you need the datasets configured in a specific workspace.
Choose this operation when: you need the dashboards in a workspace.

### PowerBI 35 — Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin

Lists the links between datasets and their upstream dataflows in a workspace, not dashboards.

Choose PowerBI 35 when: you need to see which datasets in a workspace depend on which dataflows.
Choose this operation when: you need the dashboards in a workspace.

### PowerBI 36 — Reports_GetReportsInGroupAsAdmin

Lists reports in a workspace, not dashboards.

Choose PowerBI 36 when: you need the reports configured in a specific workspace.
Choose this operation when: you need the dashboards in a workspace.
