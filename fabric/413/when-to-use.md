---
plane: Fabric
spotultra_id: "413"
operation_id: Items_GetLakehouse
capability: lakehouse/lakehouse/get
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 413 — Items_GetLakehouse

## Use this when

- You already know a lakehouse's ID and want to see its current display name and description.
- You need the OneLake tables and files paths for one specific lakehouse to point another tool or notebook at it.
- You want to check whether a particular lakehouse's SQL analytics endpoint has finished provisioning.
- You want to confirm whether a specific lakehouse is schema-enabled by checking for a default schema.
- You need to see the sensitivity label currently applied to one specific lakehouse.
- You want to verify a lakehouse still exists and is accessible before performing a follow-up action on it.
