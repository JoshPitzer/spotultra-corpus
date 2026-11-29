---
plane: PowerBI
spotultra_id: "20"
operation_id: Dashboards_GetDashboardUsersAsAdmin
capability: user-access/artifact-users/dashboard
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/users
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 20 — Dashboards_GetDashboardUsersAsAdmin

## Commonly confused with

### PowerBI 8 — Apps_GetAppUsersAsAdmin

This lists users with access to an app, not a dashboard.

Choose PowerBI 8 when: the artifact whose access list you need is an app.
Choose this operation when: the artifact whose access list you need is a dashboard.

### PowerBI 16 — Capacities_GetCapacityUsersAsAdmin

This lists users with access to a capacity, not a dashboard.

Choose PowerBI 16 when: the artifact whose access list you need is a capacity.
Choose this operation when: the artifact whose access list you need is a dashboard.

### PowerBI 24 — Dataflows_GetDataflowUsersAsAdmin

This lists users with access to a dataflow, not a dashboard.

Choose PowerBI 24 when: the artifact whose access list you need is a dataflow.
Choose this operation when: the artifact whose access list you need is a dashboard.

### PowerBI 27 — Datasets_GetDatasetUsersAsAdmin

This lists users with access to a dataset, not a dashboard.

Choose PowerBI 27 when: the artifact whose access list you need is a dataset.
Choose this operation when: the artifact whose access list you need is a dashboard.

### PowerBI 53 — Reports_GetReportUsersAsAdmin

This lists users with access to a report, not a dashboard.

Choose PowerBI 53 when: the artifact whose access list you need is a report.
Choose this operation when: the artifact whose access list you need is a dashboard.
