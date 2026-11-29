---
plane: PowerBI
spotultra_id: "52"
operation_id: Reports_GetReportSubscriptionsAsAdmin
capability: tenant-inventory-audit/admin-reports/subscriptions
method: GET
path: /v1.0/myorg/admin/reports/{reportId}/subscriptions
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 52 — Reports_GetReportSubscriptionsAsAdmin

## Commonly confused with

### PowerBI 51 — Reports_GetReportsAsAdmin

Lists all reports across the tenant rather than one report's subscriptions.

Choose PowerBI 51 when: you need the list of reports across the whole tenant, for example to first find a report's ID.
Choose this operation when: you already have a specific report's ID and need its email subscription details.
