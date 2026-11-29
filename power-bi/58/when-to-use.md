---
plane: PowerBI
spotultra_id: "58"
operation_id: Users_GetUserSubscriptionsAsAdmin
capability: user-access/user-access/list-subscriptions
method: GET
path: /v1.0/myorg/admin/users/{userId}/subscriptions
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 58 — Users_GetUserSubscriptionsAsAdmin

## Use this when

- As a Fabric administrator, you need to see every email subscription a specific user has set up, tenant-wide.
- You're investigating why a user is receiving frequent report or dashboard emails and want to see their active subscriptions.
- You need to check whether a departing employee's subscriptions should be disabled or reassigned before their account is removed.
- You want to confirm the frequency, start date, or end date of a subscription a user configured on a specific report or dashboard.
- You're auditing subscription usage across the tenant, one user at a time, as part of a governance review.
- A service principal used by a monitoring tool needs to enumerate a user's subscriptions to detect unusually heavy scheduled email delivery.
