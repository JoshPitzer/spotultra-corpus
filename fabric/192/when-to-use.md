---
plane: Fabric
spotultra_id: "192"
operation_id: Items_DeleteDataBuildToolJob
capability: data-factory/data-build-tool-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 192 — Items_DeleteDataBuildToolJob

## Use this when

- You want to permanently remove a specific dbt job (DataBuildToolJob) from a Fabric workspace.
- A DataBuildToolJob is obsolete or was created by mistake and needs to be cleaned up.
- You're decommissioning a data pipeline and need to remove its associated DataBuildToolJob item.
- You already know exactly which DataBuildToolJob to delete, by its item ID.
- You're tearing down test or temporary DataBuildToolJob items after a migration or trial.
