---
plane: Fabric
spotultra_id: "200"
operation_id: Items_CreateDataPipeline
capability: data-factory/data-pipeline/create
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 200 — Items_CreateDataPipeline

## Commonly confused with

### Fabric 199 — Items_ListDataPipelines

Sibling 199 reads the workspace's existing data pipelines (GET) rather than creating a new one.

Choose Fabric 199 when: the goal is to see the data pipelines that already exist in a workspace.
Choose this operation when: a new data pipeline needs to be added to a workspace.

### Fabric 201 — Items_DeleteDataPipeline

Sibling 201 removes an existing data pipeline (DELETE), the opposite of bringing a new one into existence.

Choose Fabric 201 when: an existing, already-identified data pipeline needs to be removed.
Choose this operation when: a data pipeline that does not yet exist needs to be created.

### Fabric 202 — Items_GetDataPipeline

Sibling 202 retrieves the properties of one already-existing data pipeline by its ID (GET), rather than creating a pipeline.

Choose Fabric 202 when: the pipeline already exists and only its current details are needed.
Choose this operation when: the pipeline does not exist yet and needs to be created.

### Fabric 203 — Items_UpdateDataPipeline

Sibling 203 changes the display name or description of an already-existing data pipeline (PATCH), rather than bringing a new pipeline into existence.

Choose Fabric 203 when: an existing pipeline's name or description needs to change.
Choose this operation when: no pipeline exists yet with the intended identity and one needs to be created.

### Fabric 204 — Items_GetDataPipelineDefinition

Sibling 204 retrieves the definition content of an already-existing data pipeline (POST getDefinition), rather than creating a new pipeline.

Choose Fabric 204 when: an existing pipeline's underlying definition content needs to be read.
Choose this operation when: the pipeline does not exist yet and needs to be created, optionally with definition content supplied at creation.

### Fabric 213 — Items_UpdateDataPipelineDefinition

Sibling 213 overwrites the definition content of an already-existing data pipeline (POST updateDefinition), rather than creating a new pipeline item.

Choose Fabric 213 when: an existing pipeline's definition content needs to be replaced.
Choose this operation when: the pipeline item itself does not exist yet and needs to be created.
