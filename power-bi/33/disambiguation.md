---
plane: PowerBI
spotultra_id: "33"
operation_id: Dataflows_GetUpstreamDataflowsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/upstream-dataflows
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 33 — Dataflows_GetUpstreamDataflowsInGroupAsAdmin

## Commonly confused with

### PowerBI 31 — Dashboards_GetDashboardsInGroupAsAdmin

Lists dashboards in the workspace, not a dataflow's upstream dependencies.

Choose PowerBI 31 when: you need the dashboards in a workspace.
Choose this operation when: you need to trace a specific dataflow's upstream dependencies.

### PowerBI 32 — Dataflows_GetDataflowsInGroupAsAdmin

Lists all dataflows in the workspace rather than one dataflow's upstream dependencies.

Choose PowerBI 32 when: you need the full list of dataflows configured in a workspace.
Choose this operation when: you need the upstream dependencies of one specific, named dataflow.

### PowerBI 34 — Datasets_GetDatasetsInGroupAsAdmin

Lists datasets in the workspace, not a dataflow's upstream dependencies.

Choose PowerBI 34 when: you need the datasets configured in a workspace.
Choose this operation when: you need to trace a specific dataflow's upstream dependencies.

### PowerBI 35 — Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin

Links datasets to their upstream dataflows, rather than tracing one dataflow's own upstream dataflow dependencies.

Choose PowerBI 35 when: you need to see which datasets in a workspace depend on which dataflows.
Choose this operation when: you need the upstream dataflows feeding one specific dataflow.

### PowerBI 36 — Reports_GetReportsInGroupAsAdmin

Lists reports in the workspace, not a dataflow's upstream dependencies.

Choose PowerBI 36 when: you need the reports configured in a workspace.
Choose this operation when: you need to trace a specific dataflow's upstream dependencies.
