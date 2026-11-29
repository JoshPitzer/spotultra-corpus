---
plane: PowerBI
spotultra_id: "32"
operation_id: Dataflows_GetDataflowsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dataflows
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dataflows
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 32 — Dataflows_GetDataflowsInGroupAsAdmin

## Commonly confused with

### PowerBI 31 — Dashboards_GetDashboardsInGroupAsAdmin

Lists dashboards in a workspace, not dataflows.

Choose PowerBI 31 when: you need the dashboards in a specific workspace.
Choose this operation when: you need the dataflows configured in a workspace.

### PowerBI 33 — Dataflows_GetUpstreamDataflowsInGroupAsAdmin

Lists the upstream dataflows feeding one specific dataflow, rather than listing all dataflows in the workspace.

Choose PowerBI 33 when: you need to trace which dataflows a single, named dataflow depends on.
Choose this operation when: you need the full list of dataflows configured in a workspace.

### PowerBI 34 — Datasets_GetDatasetsInGroupAsAdmin

Lists datasets in a workspace, not dataflows.

Choose PowerBI 34 when: you need the datasets configured in a specific workspace.
Choose this operation when: you need the dataflows configured in a workspace.

### PowerBI 35 — Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin

Lists dataset-to-dataflow links, not the workspace's dataflows themselves.

Choose PowerBI 35 when: you need to see which datasets in a workspace depend on which dataflows.
Choose this operation when: you need the dataflows configured in a workspace.

### PowerBI 36 — Reports_GetReportsInGroupAsAdmin

Lists reports in a workspace, not dataflows.

Choose PowerBI 36 when: you need the reports configured in a specific workspace.
Choose this operation when: you need the dataflows configured in a workspace.
