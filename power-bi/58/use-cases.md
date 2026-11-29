---
plane: PowerBI
spotultra_id: "58"
operation_id: Users_GetUserSubscriptionsAsAdmin
capability: user-access/user-access/list-subscriptions
method: GET
path: /v1.0/myorg/admin/users/{userId}/subscriptions
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 58 — Users_GetUserSubscriptionsAsAdmin

## 1. Cleaning up a departing employee's scheduled emails

Before an employee's account is deactivated, a Fabric administrator wants to see every subscription that person has set up, so the deliveries can be disabled or handed off. Listing the user's subscriptions tenant-wide surfaces each one, including its frequency and the report or dashboard it's tied to.

## 2. Diagnosing an unexpected flood of scheduled emails

A user reports receiving far more automated report emails than expected, and an administrator wants to see exactly which subscriptions are configured under that account. This operation returns the full list of the user's subscriptions with their frequency, enabled status, and target item.

## 3. Auditing subscription usage as part of a governance review

A governance team reviewing scheduled-delivery usage across the tenant checks, user by user, which subscriptions are active, on what items, and how frequently they run. This admin-scoped listing provides that detail for any user in the tenant without needing to be that user.
