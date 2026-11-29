---
plane: PowerBI
spotultra_id: "211"
operation_id: Reports_GetDatasourcesInGroup
capability: reports/report-datasources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 211 — Reports_GetDatasourcesInGroup

## 1. Tracking down which server a paginated report depends on

A workspace administrator is planning to decommission a database server and needs to know which paginated reports in a workspace point to it. Fetching a report's data sources returns the `server` and `database` connection details, letting the administrator confirm or rule out that report.

## 2. Finding the gateway bound to a paginated report

Before troubleshooting a failed scheduled refresh, someone needs to know which on-premises data gateway a paginated report in a workspace uses. Retrieving the report's data sources returns the `gatewayId`, pointing them to the right gateway to check.

## 3. Auditing paginated report dependencies before a workspace migration

Ahead of moving a workspace's content elsewhere, an administrator wants a full picture of external dependencies for each paginated report in it. Getting a report's data sources lists every connection the report relies on, feeding into the migration checklist.
