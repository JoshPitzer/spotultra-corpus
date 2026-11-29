---
plane: Fabric
spotultra_id: "411"
operation_id: Items_CreateLakehouse
capability: lakehouse/lakehouse/create
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 411 — Items_CreateLakehouse

## Use this when

- You need to set up a brand-new lakehouse to hold data for a workspace.
- You want to provision a lakehouse with a specific display name and description as the starting point for a new data project.
- You want a new lakehouse placed into a particular folder within a workspace, rather than at the workspace root.
- You want the new lakehouse to be schema-enabled from the moment it's created.
- You want to create a lakehouse pre-populated with a known set of shortcuts, data access roles, and metadata by supplying a public definition at creation time.
- You want a sensitivity label applied to the lakehouse as soon as it's created, with control over whether creation should fail if the label can't be applied.
