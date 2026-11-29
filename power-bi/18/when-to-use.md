---
plane: PowerBI
spotultra_id: "18"
operation_id: Dashboards_GetDashboardSubscriptionsAsAdmin
capability: tenant-inventory-audit/admin-dashboards/subscriptions
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/subscriptions
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 18 — Dashboards_GetDashboardSubscriptionsAsAdmin

## Use this when

- You're a tenant administrator and already know a dashboard's ID, and need to see every email subscription set up for it, anywhere in the tenant.
- You need to identify exactly who is subscribed to a dashboard — by display name, email address, and principal type — without needing personal access to that dashboard.
- You're checking whether a dashboard subscription is currently enabled, and its frequency and start or end dates, as part of a tenant-wide review.
- You want the Microsoft Graph identifier (`graphId`) for a dashboard's subscribers, which is only exposed through this admin listing.
- You're auditing whether a subscription links back to the dashboard content or includes a preview image, for a dashboard anywhere in the organization.
