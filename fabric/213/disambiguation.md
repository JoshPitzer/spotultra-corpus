---
plane: Fabric
spotultra_id: "213"
operation_id: Items_UpdateDataPipelineDefinition
capability: data-factory/data-pipeline/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 213 — Items_UpdateDataPipelineDefinition

## Commonly confused with

### Fabric 199 — Items_ListDataPipelines

Sibling 199 lists a workspace's data pipelines and their summary properties (GET) rather than replacing one pipeline's definition content.

Choose Fabric 199 when: the goal is to see which pipelines exist, not to change one's content.
Choose this operation when: a specific, already-identified pipeline's definition content needs to be replaced.

### Fabric 200 — Items_CreateDataPipeline

Sibling 200 creates a brand-new data pipeline (POST), optionally with initial definition content, rather than replacing the content of an item that already exists.

Choose Fabric 200 when: no pipeline exists yet and one needs to be created.
Choose this operation when: the pipeline item already exists and its definition content needs to be replaced.

### Fabric 201 — Items_DeleteDataPipeline

Sibling 201 removes the pipeline entirely (DELETE) rather than replacing its definition content.

Choose Fabric 201 when: the pipeline should no longer exist afterward.
Choose this operation when: the pipeline item should keep existing, just with new definition content.

### Fabric 202 — Items_GetDataPipeline

Sibling 202 retrieves the pipeline's summary properties — name, description, folder (GET) — rather than changing its definition content.

Choose Fabric 202 when: only the pipeline's summary properties need to be read, nothing changed.
Choose this operation when: the pipeline's definition content needs to be replaced.

### Fabric 203 — Items_UpdateDataPipeline

Sibling 203 changes the pipeline's display name or description (PATCH), not its underlying definition content.

Choose Fabric 203 when: only the pipeline's name or description needs to change.
Choose this operation when: the pipeline's underlying definition content (its activities) needs to be replaced.

### Fabric 204 — Items_GetDataPipelineDefinition

Sibling 204 retrieves the pipeline's existing definition content (POST getDefinition), the read counterpart to this write.

Choose Fabric 204 when: the pipeline's existing definition content needs to be read, not changed.
Choose this operation when: the pipeline's definition content needs to be replaced with new content.
