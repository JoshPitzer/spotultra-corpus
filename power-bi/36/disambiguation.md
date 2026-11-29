---
plane: PowerBI
spotultra_id: "36"
operation_id: Reports_GetReportsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/reports
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/reports
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 36 — Reports_GetReportsInGroupAsAdmin

## Commonly confused with

### PowerBI 31 — Dashboards_GetDashboardsInGroupAsAdmin

Lists dashboards in this workspace, not reports.

Choose PowerBI 31 when: you need the dashboards in a specific workspace.
Choose this operation when: you need the reports in a workspace.

### PowerBI 32 — Dataflows_GetDataflowsInGroupAsAdmin

Lists dataflows in this workspace, not reports.

Choose PowerBI 32 when: you need the dataflows configured in a specific workspace.
Choose this operation when: you need the reports in a workspace.

### PowerBI 33 — Dataflows_GetUpstreamDataflowsInGroupAsAdmin

Lists a dataflow's upstream dependencies, not the workspace's reports.

Choose PowerBI 33 when: you need to trace which dataflows a specific dataflow depends on.
Choose this operation when: you need the reports in a workspace.

### PowerBI 34 — Datasets_GetDatasetsInGroupAsAdmin

Lists datasets in this workspace, not reports.

Choose PowerBI 34 when: you need the datasets configured in a specific workspace.
Choose this operation when: you need the reports in a workspace.

### PowerBI 35 — Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin

Lists dataset-to-dataflow relationships, not the workspace's reports.

Choose PowerBI 35 when: you need to see which datasets in a workspace depend on which dataflows.
Choose this operation when: you need the reports in a workspace.
