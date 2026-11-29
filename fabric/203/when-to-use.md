---
plane: Fabric
spotultra_id: "203"
operation_id: Items_UpdateDataPipeline
capability: data-factory/data-pipeline/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 203 — Items_UpdateDataPipeline

## Use this when

- You want to rename an existing data pipeline.
- You need to update a data pipeline's description to reflect what it actually does now.
- You're standardizing naming conventions and need to change several pipelines' display names.
- You want to add or correct a description on a pipeline that was created without one.
- You need to fix a typo in a pipeline's name without recreating the pipeline.
- You're documenting a pipeline's purpose by writing a clearer description for it.
