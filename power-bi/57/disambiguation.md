---
plane: PowerBI
spotultra_id: "57"
operation_id: Users_GetUserArtifactAccessAsAdmin
capability: user-access/user-access/list-artifact-access
method: GET
path: /v1.0/myorg/admin/users/{userId}/artifactAccess
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 57 — Users_GetUserArtifactAccessAsAdmin

## Commonly confused with

### Fabric 100 — Users_ListAccessEntities

This sibling lists permission details across both Fabric and Power BI items for a user, on the Fabric plane, a broader listing than just Power BI items.

Choose Fabric 100 when: the goal is a single tenant-wide listing that covers both Fabric items (notebooks, lakehouses, pipelines, and more) and Power BI items together, with detailed per-item permissions such as Read, Write, Reshare, Explore, and Execute.
Choose this operation when: the integration is built against the Power BI REST API surface (`api.powerbi.com`) and only Power BI artifact types (reports, dashboards, datasets, dataflows, apps, workspaces, capacities) are of interest.

### PowerBI 58 — Users_GetUserSubscriptionsAsAdmin

This sibling lists the subscriptions a user holds, not the items they can access.

Choose PowerBI 58 when: the goal is to see which email subscriptions a user has set up on Power BI reports or dashboards.
Choose this operation when: the goal is to see which Power BI items (reports, dashboards, etc.) a user can access and at what access right, not their subscriptions.
