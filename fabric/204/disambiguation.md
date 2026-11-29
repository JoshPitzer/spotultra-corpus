---
plane: Fabric
spotultra_id: "204"
operation_id: Items_GetDataPipelineDefinition
capability: data-factory/data-pipeline/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 204 — Items_GetDataPipelineDefinition

## Commonly confused with

### Fabric 199 — Items_ListDataPipelines

Sibling 199 lists a workspace's data pipelines and their summary properties (GET), not the definition content of any single one.

Choose Fabric 199 when: the goal is to see which pipelines exist, not to read the content of one.
Choose this operation when: a specific pipeline's underlying definition (its activities) needs to be retrieved.

### Fabric 200 — Items_CreateDataPipeline

Sibling 200 creates a brand-new data pipeline (POST), optionally supplying definition content, rather than reading an existing pipeline's definition.

Choose Fabric 200 when: no pipeline exists yet and one needs to be created.
Choose this operation when: an existing pipeline's definition content needs to be read.

### Fabric 201 — Items_DeleteDataPipeline

Sibling 201 removes the pipeline entirely (DELETE) rather than reading its definition content.

Choose Fabric 201 when: the pipeline should no longer exist afterward.
Choose this operation when: the pipeline should keep existing and its definition content needs to be read.

### Fabric 202 — Items_GetDataPipeline

Sibling 202 retrieves the pipeline's summary properties — name, description, folder (GET) — not its definition content (its activities).

Choose Fabric 202 when: only the pipeline's summary properties are needed, not its underlying activities.
Choose this operation when: the pipeline's actual definition content — its activities — is needed.

### Fabric 203 — Items_UpdateDataPipeline

Sibling 203 changes the pipeline's display name or description (PATCH) rather than retrieving its definition content.

Choose Fabric 203 when: the pipeline's name or description needs to change.
Choose this operation when: the pipeline's definition content needs to be read, not its name or description.

### Fabric 213 — Items_UpdateDataPipelineDefinition

Sibling 213 overwrites the pipeline's definition content (POST updateDefinition), the write counterpart to this read.

Choose Fabric 213 when: the pipeline's definition content needs to be replaced with new content.
Choose this operation when: the pipeline's existing definition content needs to be read, not changed.
