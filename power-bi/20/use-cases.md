---
plane: PowerBI
spotultra_id: "20"
operation_id: Dashboards_GetDashboardUsersAsAdmin
capability: user-access/artifact-users/dashboard
method: GET
path: /v1.0/myorg/admin/dashboards/{dashboardId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 20 — Dashboards_GetDashboardUsersAsAdmin

## 1. Tenant-wide access audit for an executive dashboard

A Fabric administrator needs to document exactly which users, groups, and service principals can access a widely distributed executive dashboard before a security review. Calling this operation against the dashboard's ID returns every principal with an access-right entry, tenant-wide, regardless of whether the administrator personally has access to it.

## 2. Investigating access after a dashboard owner departs

When the person who built a dashboard leaves the organization, an administrator needs to know who still has rights to it so access can be reassigned or revoked appropriately. This operation surfaces the complete list of current principals and their exact access rights without requiring the admin to first be added as a user of the dashboard.

## 3. Confirming a sharing change reached the intended audience

After a team updates who a dashboard is shared with, an administrator wants to confirm the change is reflected correctly at the tenant level. Calling this operation returns the current access list so the administrator can verify the expected principals and access rights are present.
