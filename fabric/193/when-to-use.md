---
plane: Fabric
spotultra_id: "193"
operation_id: Items_GetDataBuildToolJob
capability: data-factory/data-build-tool-job/get
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 193 — Items_GetDataBuildToolJob

## Use this when

- You already know a DataBuildToolJob's item ID and want its current properties.
- You want to confirm a specific dbt job's display name, description, or OneLake root path.
- You need to check a particular DataBuildToolJob's folder placement or sensitivity label.
- You're verifying that a specific DataBuildToolJob still exists in a workspace.
- You want the up-to-date properties of one dbt job right before acting on it (updating, deleting, or scheduling it).
