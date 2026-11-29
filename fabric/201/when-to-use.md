---
plane: Fabric
spotultra_id: "201"
operation_id: Items_DeleteDataPipeline
capability: data-factory/data-pipeline/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 201 — Items_DeleteDataPipeline

## Use this when

- You need to remove a data pipeline that's no longer needed from a workspace.
- You want to permanently and irrecoverably delete a data pipeline, using a hard delete.
- You're cleaning up test or temporary pipelines after they've served their purpose.
- You're decommissioning a workspace and need to remove its pipelines one by one.
- You created a pipeline by mistake and need it removed.
- You want a pipeline soft-deleted so it can potentially be recovered, rather than permanently destroyed.
