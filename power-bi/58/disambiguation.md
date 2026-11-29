---
plane: PowerBI
spotultra_id: "58"
operation_id: Users_GetUserSubscriptionsAsAdmin
capability: user-access/user-access/list-subscriptions
method: GET
path: /v1.0/myorg/admin/users/{userId}/subscriptions
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 58 — Users_GetUserSubscriptionsAsAdmin

## Commonly confused with

### Fabric 100 — Users_ListAccessEntities

This sibling lists items and permissions a user can access, on the Fabric plane, not the subscriptions they hold.

Choose Fabric 100 when: the goal is to see which Fabric and Power BI items a user can access and with what permissions.
Choose this operation when: the goal is to see which email subscriptions a user has configured, not what items they can access.

### PowerBI 57 — Users_GetUserArtifactAccessAsAdmin

This sibling lists the Power BI items a user can access, not the subscriptions they hold.

Choose PowerBI 57 when: the goal is to see which Power BI reports, dashboards, or other items a user can access and their access right.
Choose this operation when: the goal is to see the user's email subscriptions to reports or dashboards, not their general access to items.
