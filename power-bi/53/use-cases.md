---
plane: PowerBI
spotultra_id: "53"
operation_id: Reports_GetReportUsersAsAdmin
capability: user-access/artifact-users/report
method: GET
path: /v1.0/myorg/admin/reports/{reportId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 53 — Reports_GetReportUsersAsAdmin

## 1. Tenant-wide access audit for a widely shared report

A Fabric administrator needs to document exactly which users, groups, and service principals can access a report that circulates broadly across the organization, before a security review. Calling this operation against the report's ID returns every principal with an access-right entry, tenant-wide, regardless of whether the administrator personally has access to it.

## 2. Investigating access after a report owner departs

When the person who built a report leaves the organization, an administrator needs to know who still has rights to it so access can be reassigned or revoked appropriately. This operation surfaces the complete list of current principals and their exact access rights without requiring the admin to first be added as a user of the report.

## 3. Confirming a sharing change reached the intended audience

After a team updates who a report is shared with, an administrator wants to confirm the change is reflected correctly at the tenant level. Calling this operation returns the current access list so the administrator can verify the expected principals and access rights are present.
