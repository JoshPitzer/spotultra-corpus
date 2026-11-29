---
plane: PowerBI
spotultra_id: "27"
operation_id: Datasets_GetDatasetUsersAsAdmin
capability: user-access/artifact-users/dataset
method: GET
path: /v1.0/myorg/admin/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 27 — Datasets_GetDatasetUsersAsAdmin

## Commonly confused with

### PowerBI 8 — Apps_GetAppUsersAsAdmin

This lists users with access to an app, not a dataset.

Choose PowerBI 8 when: the artifact whose access list you need is an app.
Choose this operation when: the artifact whose access list you need is a dataset.

### PowerBI 16 — Capacities_GetCapacityUsersAsAdmin

This lists users with access to a capacity, not a dataset.

Choose PowerBI 16 when: the artifact whose access list you need is a capacity.
Choose this operation when: the artifact whose access list you need is a dataset.

### PowerBI 20 — Dashboards_GetDashboardUsersAsAdmin

This lists users with access to a dashboard, not a dataset.

Choose PowerBI 20 when: the artifact whose access list you need is a dashboard.
Choose this operation when: the artifact whose access list you need is a dataset.

### PowerBI 24 — Dataflows_GetDataflowUsersAsAdmin

This lists users with access to a dataflow, not a dataset.

Choose PowerBI 24 when: the artifact whose access list you need is a dataflow.
Choose this operation when: the artifact whose access list you need is a dataset.

### PowerBI 53 — Reports_GetReportUsersAsAdmin

This lists users with access to a report, not a dataset.

Choose PowerBI 53 when: the artifact whose access list you need is a report.
Choose this operation when: the artifact whose access list you need is a dataset.
