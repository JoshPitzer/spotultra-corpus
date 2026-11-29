---
plane: Fabric
spotultra_id: "203"
operation_id: Items_UpdateDataPipeline
capability: data-factory/data-pipeline/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 203 — Items_UpdateDataPipeline

## Commonly confused with

### Fabric 199 — Items_ListDataPipelines

Sibling 199 reads the full list of a workspace's data pipelines (GET) rather than changing one pipeline's properties.

Choose Fabric 199 when: the goal is to see which data pipelines exist, not to change one.
Choose this operation when: a specific, already-identified data pipeline's name or description needs to change.

### Fabric 200 — Items_CreateDataPipeline

Sibling 200 brings a new data pipeline into existence (POST) rather than changing an existing one's properties.

Choose Fabric 200 when: no pipeline exists yet and one needs to be created.
Choose this operation when: an existing pipeline's name or description needs to change.

### Fabric 201 — Items_DeleteDataPipeline

Sibling 201 removes the data pipeline entirely (DELETE) rather than changing its name or description.

Choose Fabric 201 when: the pipeline should no longer exist afterward.
Choose this operation when: the pipeline should keep existing, just with a different name or description.

### Fabric 202 — Items_GetDataPipeline

Sibling 202 only reads the pipeline's current properties (GET) without changing anything.

Choose Fabric 202 when: nothing about the pipeline needs to change — only its current properties need to be read.
Choose this operation when: the pipeline's name or description needs to actually change.

### Fabric 204 — Items_GetDataPipelineDefinition

Sibling 204 retrieves the pipeline's full definition payload — its underlying activities (POST getDefinition) — rather than changing its display name or description.

Choose Fabric 204 when: the pipeline's definition content needs to be read.
Choose this operation when: the pipeline's display name or description needs to change, not its definition content.

### Fabric 213 — Items_UpdateDataPipelineDefinition

Sibling 213 overwrites the pipeline's full definition payload — its activities (POST updateDefinition) — rather than its display name or description.

Choose Fabric 213 when: the pipeline's underlying definition content (its activities) needs to be replaced.
Choose this operation when: only the pipeline's display name or description needs to change, not its definition content.
