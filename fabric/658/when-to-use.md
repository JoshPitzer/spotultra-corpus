---
plane: Fabric
spotultra_id: "658"
operation_id: Items_CreateWarehouse
capability: warehouse/warehouse/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouses
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 658 — Items_CreateWarehouse

## Use this when

- You need to provision a brand-new data warehouse in a Fabric workspace.
- You're setting up a new workspace and want to add a warehouse to it as part of the initial setup.
- You want to create a warehouse with a specific collation, such as a case-insensitive collation for compatibility with existing tooling.
- You want the new warehouse placed inside a particular folder within the workspace rather than at the workspace root.
- You're automating environment provisioning and need to spin up a warehouse programmatically rather than through the Fabric portal.
- You want to apply a sensitivity label to a warehouse at the moment it's created.
- You have a SQL project or a dacpac and want the new warehouse created with its tables and views.
