---
plane: Fabric
spotultra_id: "100"
operation_id: Users_ListAccessEntities
capability: user-access/user-access/list-access-entities
method: GET
path: /v1/admin/users/{userId}/access
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 100 — Users_ListAccessEntities

## Commonly confused with

### PowerBI 57 — Users_GetUserArtifactAccessAsAdmin

This sibling lists a specific Power BI item type (reports, dashboards, etc.) a given user can access, on the Power BI plane, rather than the broader Fabric-and-Power-BI permission-entity listing.

Choose PowerBI 57 when: the integration is built against the Power BI REST API surface (`api.powerbi.com`) and only Power BI artifact types (reports, dashboards, datasets, dataflows, apps, workspaces, capacities) are of interest.
Choose this operation when: the goal is a single tenant-wide listing that covers both Fabric items (notebooks, lakehouses, pipelines, and more) and Power BI items together, with detailed per-item permissions such as Read, Write, Reshare, Explore, and Execute.

### PowerBI 58 — Users_GetUserSubscriptionsAsAdmin

This sibling lists the subscriptions a given user holds, not the items and permissions they can access.

Choose PowerBI 58 when: the goal is to see which email subscriptions a user has set up on Power BI reports or dashboards.
Choose this operation when: the goal is to see which items across Fabric and Power BI a user can access and with what permissions, not their subscriptions.
