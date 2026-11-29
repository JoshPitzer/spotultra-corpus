---
plane: Fabric
spotultra_id: "204"
operation_id: Items_GetDataPipelineDefinition
capability: data-factory/data-pipeline/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 204 — Items_GetDataPipelineDefinition

## Use this when

- You need the actual content — the activities and configuration — of an existing data pipeline, not just its name or description.
- You want to back up a data pipeline's definition before making changes to it.
- You're copying a pipeline's structure so it can be recreated in another workspace.
- You need to inspect a pipeline's underlying activities to understand what it actually does.
- You're building a diff or comparison between two versions of a pipeline's definition.
- You want to export a pipeline's definition for source control or version tracking.
