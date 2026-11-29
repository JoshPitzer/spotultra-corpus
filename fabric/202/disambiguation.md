---
plane: Fabric
spotultra_id: "202"
operation_id: Items_GetDataPipeline
capability: data-factory/data-pipeline/get
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 202 — Items_GetDataPipeline

## Commonly confused with

### Fabric 199 — Items_ListDataPipelines

Sibling 199 returns every data pipeline in a workspace (GET) rather than a single, already-identified one.

Choose Fabric 199 when: the pipeline's ID isn't known yet, or the goal is to see all pipelines in the workspace.
Choose this operation when: a specific pipeline's ID is already known and only that pipeline's details are needed.

### Fabric 200 — Items_CreateDataPipeline

Sibling 200 creates a brand-new data pipeline (POST) rather than reading an existing one.

Choose Fabric 200 when: no pipeline exists yet and one needs to be created.
Choose this operation when: the pipeline already exists and its current details are needed.

### Fabric 201 — Items_DeleteDataPipeline

Sibling 201 removes the data pipeline (DELETE) rather than reading its properties.

Choose Fabric 201 when: the pipeline should no longer exist afterward.
Choose this operation when: the pipeline should keep existing and only its current details are needed.

### Fabric 203 — Items_UpdateDataPipeline

Sibling 203 changes the data pipeline's display name or description (PATCH) rather than only reading them.

Choose Fabric 203 when: the pipeline's name or description needs to change.
Choose this operation when: nothing about the pipeline needs to change — only its current properties need to be read.

### Fabric 204 — Items_GetDataPipelineDefinition

Sibling 204 retrieves the pipeline's full definition payload — its underlying activities and content (POST getDefinition) — rather than its summary properties like name and description.

Choose Fabric 204 when: the pipeline's actual definition content (its activities) is needed.
Choose this operation when: only the pipeline's summary properties (name, description, folder, sensitivity label) are needed, not its definition content.

### Fabric 213 — Items_UpdateDataPipelineDefinition

Sibling 213 overwrites the pipeline's definition payload (POST updateDefinition) rather than reading its properties.

Choose Fabric 213 when: the pipeline's underlying definition content needs to be replaced.
Choose this operation when: nothing is being changed — only the pipeline's current properties need to be read.
