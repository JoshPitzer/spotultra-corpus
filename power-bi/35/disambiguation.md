---
plane: PowerBI
spotultra_id: "35"
operation_id: Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dataset-dataflow-links
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 35 — Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin

## Commonly confused with

### PowerBI 31 — Dashboards_GetDashboardsInGroupAsAdmin

Lists dashboards in the workspace, not dataset-to-dataflow relationships.

Choose PowerBI 31 when: you need the dashboards in a workspace.
Choose this operation when: you need to see which datasets in a workspace depend on which dataflows.

### PowerBI 32 — Dataflows_GetDataflowsInGroupAsAdmin

Lists the workspace's dataflows themselves, not which datasets depend on them.

Choose PowerBI 32 when: you need the full list of dataflows configured in a workspace.
Choose this operation when: you need to see the dataset-to-dataflow dependency links across a workspace.

### PowerBI 33 — Dataflows_GetUpstreamDataflowsInGroupAsAdmin

Traces one dataflow's own upstream dataflow dependencies, not dataset-to-dataflow links across the whole workspace.

Choose PowerBI 33 when: you need to trace which other dataflows a single, named dataflow depends on.
Choose this operation when: you need every dataset-to-dataflow link in the workspace.

### PowerBI 34 — Datasets_GetDatasetsInGroupAsAdmin

Lists the workspace's datasets themselves, not their links to upstream dataflows.

Choose PowerBI 34 when: you need the datasets in a workspace along with their own configuration and metadata.
Choose this operation when: you need the dataset-to-dataflow dependency links across a workspace.

### PowerBI 36 — Reports_GetReportsInGroupAsAdmin

Lists reports in the workspace, not dataset-to-dataflow relationships.

Choose PowerBI 36 when: you need the reports configured in a workspace.
Choose this operation when: you need to see which datasets in a workspace depend on which dataflows.
