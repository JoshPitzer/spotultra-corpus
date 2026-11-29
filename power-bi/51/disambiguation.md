---
plane: PowerBI
spotultra_id: "51"
operation_id: Reports_GetReportsAsAdmin
capability: tenant-inventory-audit/admin-reports/list
method: GET
path: /v1.0/myorg/admin/reports
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 51 — Reports_GetReportsAsAdmin

## Commonly confused with

### PowerBI 52 — Reports_GetReportSubscriptionsAsAdmin

Lists the subscriptions for one specific report rather than listing all reports in the tenant.

Choose PowerBI 52 when: you already have a specific report's ID and need its email subscription details.
Choose this operation when: you need the list of reports across the whole tenant.
