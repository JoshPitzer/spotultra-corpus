---
plane: PowerBI
spotultra_id: "20"
operation_id: Dashboards_GetDashboardUsersAsAdmin
capability: user-access/artifact-users/dashboard
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 20 — Dashboards_GetDashboardUsersAsAdmin

## Use this when

- You're a tenant administrator and need to see exactly who — users, groups, or service principals — currently has access to a specific dashboard anywhere in the tenant.
- You need to confirm what access right (Read, ReadWrite, Reshare, Copy, or Owner) a particular principal holds on a tenant dashboard, without needing access to that dashboard yourself.
- You're investigating a dashboard whose owner is unavailable or has left the organization, and need to audit who can still see or manage it.
- You want to produce a tenant-wide access report for a given dashboard as part of a governance or compliance review.
- You're validating that a recent sharing change on a dashboard took effect by pulling the current tenant-wide list of dashboard users.
- You need the Microsoft Graph identifier (`graphId`) for principals with access to a dashboard, which is only exposed through this admin listing.
