---
plane: PowerBI
spotultra_id: "283"
operation_id: Reports_GetDatasources
capability: reports/report-datasources/get-datasources
method: GET
path: /v1.0/myorg/reports/{reportId}/datasources
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 283 — Reports_GetDatasources

## 1. Checking a personal paginated report's data source before sharing it

Someone has been building a paginated report in their own My Workspace and wants to confirm which server it connects to before sharing it with a teammate. Fetching the report's data sources returns the `server` and `database` connection details for review.

## 2. Finding the gateway bound to a personal paginated report

Before troubleshooting a failed scheduled refresh for a report in My Workspace, someone needs to know which on-premises data gateway it uses. Retrieving the report's data sources returns the `gatewayId`, pointing them to the right gateway to check.

## 3. Confirming a paginated report has no unbound data sources

Before moving a paginated report out of My Workspace into a shared workspace, its owner wants to make sure every data source is properly bound to a gateway. Getting the report's data sources shows whether any `gatewayId` comes back empty, flagging what still needs to be configured.
