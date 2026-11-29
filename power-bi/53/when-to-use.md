---
plane: PowerBI
spotultra_id: "53"
operation_id: Reports_GetReportUsersAsAdmin
capability: user-access/artifact-users/report
method: GET
path: /v1.0/myorg/admin/reports/{reportId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 53 — Reports_GetReportUsersAsAdmin

## Use this when

- You're a tenant administrator and need to see exactly who — users, groups, or service principals — currently has access to a specific report anywhere in the tenant.
- You need to confirm what access right (Read, ReadWrite, Reshare, Copy, or Owner) a particular principal holds on a tenant report, without needing access to that report yourself.
- You're investigating a report whose owner is unavailable or has left the organization, and need to audit who can still see or modify it.
- You want to produce a tenant-wide access report for a given report's own sharing list as part of a governance or compliance review.
- You're validating that a recent sharing change on a report took effect by pulling the current tenant-wide list of report users.
- You need the Microsoft Graph identifier (`graphId`) for principals with access to a report, which is only exposed through this admin listing.
