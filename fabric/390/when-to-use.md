---
plane: Fabric
spotultra_id: "390"
operation_id: Items_GetKQLDashboardDefinition
capability: kql/kql-dashboard/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 390 — Items_GetKQLDashboardDefinition

## Use this when

- You want to inspect the full internal structure of a KQL dashboard — its tiles, queries, and pages — not just its name.
- You're exporting a dashboard's definition to back it up or version-control it.
- You want to copy a dashboard's content into another workspace by first retrieving its definition.
- You need to review the queries and data sources a dashboard actually uses.
- You're diagnosing an issue with a dashboard's tiles or layout and need to see the underlying JSON that defines them.
- You want to retrieve a dashboard's definition in a specific format.
