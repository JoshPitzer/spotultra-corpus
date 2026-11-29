---
plane: PowerBI
spotultra_id: "8"
operation_id: Apps_GetAppUsersAsAdmin
capability: user-access/artifact-users/app
method: GET
path: /v1.0/myorg/admin/apps/{appId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 8 — Apps_GetAppUsersAsAdmin

## 1. Tenant-wide access audit for a business-critical app

A Fabric administrator needs to document exactly which users, groups, and service principals can access a widely distributed Power BI app before a security review. Calling this operation against the app's ID returns every principal with an access-right entry, tenant-wide, regardless of whether the administrator personally has access to the app.

## 2. Investigating access after an app owner departs

When the person who published an app leaves the organization, an administrator needs to know who still has rights to it so access can be reassigned or revoked appropriately. This operation surfaces the complete list of current principals and their exact access rights without requiring the admin to first be added as a user of the app.

## 3. Confirming a sharing change reached the intended audience

After a team updates who an app is shared with, an administrator wants to confirm the change is reflected correctly at the tenant level. Calling this operation returns the current access list so the administrator can verify the expected principals and access rights are present.
