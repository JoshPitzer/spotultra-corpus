---
plane: Fabric
spotultra_id: "410"
operation_id: Items_ListLakehouses
capability: lakehouse/lakehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 410 — Items_ListLakehouses

## Use this when

- You want to see every lakehouse that exists in a particular workspace.
- You need to find a lakehouse's ID by its display name before you can work with it further.
- You want to check which lakehouses in a workspace already have a SQL endpoint provisioned, and whether that provisioning succeeded.
- You want to confirm which lakehouses in a workspace are schema-enabled by checking whether a default schema is present.
- You are building an inventory or catalog of the lakehouses that live inside a specific folder of a workspace, either just that folder or including everything nested beneath it.
- You need to page through a workspace's full lakehouse list because it is too large to return in a single response.
- You want to see the OneLake tables and files paths for every lakehouse in a workspace at once, rather than looking them up one at a time.
