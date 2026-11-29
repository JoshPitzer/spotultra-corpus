---
plane: Fabric
spotultra_id: "386"
operation_id: Items_CreateKQLDashboard
capability: kql/kql-dashboard/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 386 — Items_CreateKQLDashboard

## Use this when

- You want to stand up a brand-new real-time (KQL) dashboard in a workspace.
- You're setting up a monitoring or observability dashboard for a KQL database or Eventhouse and it doesn't exist yet.
- You want to create a dashboard with a name and description now and fill in its tiles and queries later.
- You have a fully-built dashboard definition (tiles, queries, pages) ready to deploy and want it created in one step.
- You're provisioning a workspace's set of dashboards as part of setting up a new environment.
- You want a new dashboard placed into a specific folder within a workspace as soon as it's created.
