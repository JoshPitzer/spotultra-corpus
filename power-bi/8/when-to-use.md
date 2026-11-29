---
plane: PowerBI
spotultra_id: "8"
operation_id: Apps_GetAppUsersAsAdmin
capability: user-access/artifact-users/app
method: GET
path: /v1.0/myorg/admin/apps/{appId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 8 — Apps_GetAppUsersAsAdmin

## Use this when

- You're a tenant administrator and need to see exactly who — users, groups, or service principals — currently has access to a specific Power BI app anywhere in the tenant.
- You need to confirm what access right (Read, ReadWrite, Reshare, Explore, Copy, or a combination) a particular principal holds on a tenant app, without needing to have access to that app yourself.
- You're investigating an app whose owner is unavailable or has left the organization, and need to audit who can still see or interact with its content.
- You want to produce a tenant-wide access report for a given app as part of a governance or compliance review.
- You're validating that a recent sharing change on an app took effect by pulling the current tenant-wide list of app users.
- You need the Microsoft Graph identifier (`graphId`) for principals with access to an app, which is only exposed through this admin listing.
