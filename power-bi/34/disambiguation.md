---
plane: PowerBI
spotultra_id: "34"
operation_id: Datasets_GetDatasetsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/datasets
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/datasets
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 34 — Datasets_GetDatasetsInGroupAsAdmin

## Commonly confused with

### PowerBI 31 — Dashboards_GetDashboardsInGroupAsAdmin

Lists dashboards in this workspace, not datasets.

Choose PowerBI 31 when: you need the dashboards in a specific workspace.
Choose this operation when: you need the datasets in a workspace.

### PowerBI 32 — Dataflows_GetDataflowsInGroupAsAdmin

Lists dataflows in this workspace, not datasets.

Choose PowerBI 32 when: you need the dataflows configured in a specific workspace.
Choose this operation when: you need the datasets in a workspace.

### PowerBI 33 — Dataflows_GetUpstreamDataflowsInGroupAsAdmin

Lists a dataflow's upstream dependencies, not the workspace's datasets.

Choose PowerBI 33 when: you need to trace which dataflows a specific dataflow depends on.
Choose this operation when: you need the datasets in a workspace.

### PowerBI 35 — Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin

Lists the links between datasets and their upstream dataflows, rather than simply listing the workspace's datasets.

Choose PowerBI 35 when: you need to see which datasets in a workspace depend on which dataflows.
Choose this operation when: you need the datasets themselves, with their own configuration and metadata.

### PowerBI 36 — Reports_GetReportsInGroupAsAdmin

Lists reports in this workspace, not datasets.

Choose PowerBI 36 when: you need the reports configured in a specific workspace.
Choose this operation when: you need the datasets in a workspace.
