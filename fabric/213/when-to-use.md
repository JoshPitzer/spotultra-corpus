---
plane: Fabric
spotultra_id: "213"
operation_id: Items_UpdateDataPipelineDefinition
capability: data-factory/data-pipeline/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 213 — Items_UpdateDataPipelineDefinition

## Use this when

- You need to replace an existing data pipeline's activities with a new version of its content.
- You're deploying a pipeline definition from source control into an already-existing pipeline item.
- You want to restore a pipeline's definition from a previously saved backup.
- You're promoting a tested pipeline definition from one environment into an existing pipeline in another.
- You need to update a pipeline's item metadata by supplying a `.platform` file alongside its new definition.
- You're rolling back a pipeline's activities to an earlier known-good state.
