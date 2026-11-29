---
plane: PowerBI
spotultra_id: "16"
operation_id: Capacities_GetCapacityUsersAsAdmin
capability: user-access/artifact-users/capacity
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 16 — Capacities_GetCapacityUsersAsAdmin

## Use this when

- You're a tenant administrator and need to see exactly who — users, groups, or service principals — currently has access to a specific capacity anywhere in the tenant.
- You need to confirm whether a principal holds Assign (contributor) rights or full Admin rights on a given capacity, without needing rights on the capacity yourself.
- You're auditing capacity administration ahead of a licensing or governance review to confirm only the intended people can manage it.
- You're troubleshooting why a user can or cannot assign workspaces to a capacity, and need to see their current capacity access right.
- You want a tenant-wide access report for a capacity as part of a security or compliance review.
- You need the Microsoft Graph identifier (`graphId`) for principals with access to a capacity, which is only exposed through this admin listing.
