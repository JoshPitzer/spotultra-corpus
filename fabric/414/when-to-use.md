---
plane: Fabric
spotultra_id: "414"
operation_id: Items_UpdateLakehouse
capability: lakehouse/lakehouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 414 — Items_UpdateLakehouse

## Use this when

- You want to rename an existing lakehouse to something more descriptive.
- You need to fix a typo in a lakehouse's display name.
- You want to add or update the description on a lakehouse so others understand what it's for.
- You're standardizing lakehouse naming across a workspace and need to rename lakehouses to match a convention.
- You want to clear or shorten an existing lakehouse description without recreating the lakehouse.
