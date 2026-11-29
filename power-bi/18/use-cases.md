---
plane: PowerBI
spotultra_id: "18"
operation_id: Dashboards_GetDashboardSubscriptionsAsAdmin
capability: tenant-inventory-audit/admin-dashboards/subscriptions
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/subscriptions
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 18 — Dashboards_GetDashboardSubscriptionsAsAdmin

## 1. Confirming who receives a dashboard's email digest

A Fabric administrator wants to know exactly which people receive scheduled emails for a particular dashboard, without needing access to that dashboard themselves. This operation returns the dashboard's subscriptions along with each subscriber's display name and email address.

## 2. Investigating a stale or misconfigured subscription

A user reports they're no longer receiving a dashboard email they expect. An administrator calls this operation with the dashboard's ID to check whether the subscription `isEnabled`, its `frequency`, and its `startDate` and `endDate`.

## 3. Compliance review of dashboard distribution

Before a dashboard's content changes, an administrator needs a record of every person subscribed to it, including their Microsoft Graph identifier, for a compliance audit. This operation returns the full subscriber list for that dashboard in one call.
