---
plane: PowerBI
spotultra_id: "52"
operation_id: Reports_GetReportSubscriptionsAsAdmin
capability: tenant-inventory-audit/admin-reports/subscriptions
method: GET
path: /v1.0/myorg/admin/reports/{reportId}/subscriptions
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 52 — Reports_GetReportSubscriptionsAsAdmin

## 1. Auditing who receives a sensitive report by email

A tenant administrator needs to confirm exactly who is subscribed to receive a particular report by email, as part of a data access review. This operation returns every subscriber's display name, email address, and principal type for that report.

## 2. Reviewing subscription schedules for a report

An administrator investigating unexpected email traffic wants to see how often a specific report's subscriptions fire, and whether they're currently enabled. This operation returns each subscription's `frequency`, `startDate`, `endDate`, and `isEnabled` status.

## 3. Checking subscription delivery settings for a report

Before changing a report's structure, an administrator wants to see whether existing subscriptions on it link back to the live content or attach a static file, and in what format. This operation returns `linkToContent`, `previewImage`, and `attachmentFormat` for each subscription on the report.
