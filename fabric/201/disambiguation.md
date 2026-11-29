---
plane: Fabric
spotultra_id: "201"
operation_id: Items_DeleteDataPipeline
capability: data-factory/data-pipeline/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 201 — Items_DeleteDataPipeline

## Commonly confused with

### Fabric 199 — Items_ListDataPipelines

Sibling 199 reads the full list of a workspace's data pipelines (GET) rather than removing one.

Choose Fabric 199 when: the goal is to see which data pipelines exist, for example to find the ID of the one to delete.
Choose this operation when: a specific, already-identified data pipeline needs to be removed.

### Fabric 200 — Items_CreateDataPipeline

Sibling 200 brings a new data pipeline into existence (POST), the opposite of removing one.

Choose Fabric 200 when: a data pipeline that doesn't exist yet needs to be created.
Choose this operation when: an existing data pipeline needs to be removed.

### Fabric 202 — Items_GetDataPipeline

Sibling 202 retrieves a single data pipeline's properties (GET) without removing it.

Choose Fabric 202 when: the pipeline's current details are needed, and it should keep existing afterward.
Choose this operation when: the pipeline should no longer exist afterward.

### Fabric 203 — Items_UpdateDataPipeline

Sibling 203 changes an existing data pipeline's display name or description (PATCH) while leaving it in place.

Choose Fabric 203 when: the pipeline should keep existing but with a changed name or description.
Choose this operation when: the pipeline should be removed entirely.

### Fabric 204 — Items_GetDataPipelineDefinition

Sibling 204 retrieves an existing pipeline's definition content (POST getDefinition) without removing the pipeline.

Choose Fabric 204 when: the pipeline's definition content needs to be read, and the pipeline should keep existing.
Choose this operation when: the pipeline itself should be removed.

### Fabric 213 — Items_UpdateDataPipelineDefinition

Sibling 213 overwrites an existing pipeline's definition content (POST updateDefinition) while the pipeline item itself continues to exist.

Choose Fabric 213 when: the pipeline should keep existing but with new definition content.
Choose this operation when: the pipeline item itself should be removed.
