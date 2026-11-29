---
plane: PowerBI
spotultra_id: "52"
operation_id: Reports_GetReportSubscriptionsAsAdmin
capability: tenant-inventory-audit/admin-reports/subscriptions
method: GET
path: /v1.0/myorg/admin/reports/{reportId}/subscriptions
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 52 — Reports_GetReportSubscriptionsAsAdmin

## Use this when

- As a tenant administrator, you already know a specific report's ID and need to see who is subscribed to email delivery of that report.
- You are auditing email subscription schedules — frequency, start date, end date, enabled status — for a particular report.
- You need to confirm which report page a subscription targets, using `subArtifactDisplayName`.
- You are checking the attachment format or whether a subscription links back to the live report, for one specific report.
- You need the display name, email address, and principal type of every subscriber to a given report, without contacting the workspace owner.
