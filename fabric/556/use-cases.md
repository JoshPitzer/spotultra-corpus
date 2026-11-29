---
plane: Fabric
spotultra_id: "556"
operation_id: Items_UpdatePaginatedReport
capability: reports/paginated-reports/update
method: PATCH
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 556 — Items_UpdatePaginatedReport

## 1. Renaming a paginated report to match a naming standard

A workspace owner is rolling out a naming convention for finance reports and needs to rename an existing paginated report to match it. Updating the report's `displayName` applies the new name without touching the report's content or data sources.

## 2. Adding a description so others understand a report's purpose

A paginated report was published without a description, and colleagues keep asking what it's for. Updating the report's `description` field gives it a clear explanation that shows up wherever the report's metadata is displayed.

## 3. Fixing a typo in a published report's name

Someone notices a misspelled report title after publishing. Rather than republishing the whole report, updating just the `displayName` field corrects the typo in place.
