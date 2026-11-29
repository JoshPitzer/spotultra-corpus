---
plane: Fabric
spotultra_id: "182"
operation_id: Items_ListDashboards
capability: dashboards/dashboards/list
method: GET
path: /v1/workspaces/{workspaceId}/dashboards
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 182 — Items_ListDashboards

## Use this when

- You want to see every dashboard item in a specific Fabric workspace, given its workspace ID.
- You're browsing dashboards through Fabric's item model and want results scoped to a particular folder rather than the whole workspace.
- You expect a large number of dashboards and need paged results using a continuation token.
- You want each dashboard's Fabric item metadata, such as its folder, tags, or sensitivity label, alongside its name.
- You're a viewer on a workspace and want to confirm which dashboard items you can see there.
