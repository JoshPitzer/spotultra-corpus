---
plane: Fabric
spotultra_id: "199"
operation_id: Items_ListDataPipelines
capability: data-factory/data-pipeline/list
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 199 — Items_ListDataPipelines

## Commonly confused with

### Fabric 200 — Items_CreateDataPipeline

Sibling 200 creates a brand-new data pipeline in a workspace (POST) rather than reading what already exists.

Choose Fabric 200 when: a new data pipeline needs to be added to a workspace.
Choose this operation when: the goal is to see the data pipelines that already exist in a workspace.

### Fabric 201 — Items_DeleteDataPipeline

Sibling 201 removes one specific, already-identified data pipeline (DELETE), rather than enumerating pipelines.

Choose Fabric 201 when: a specific data pipeline, already identified by ID, needs to be permanently or soft-deleted.
Choose this operation when: the goal is to see which data pipelines exist, not to remove one.

### Fabric 202 — Items_GetDataPipeline

Sibling 202 retrieves the properties of one specific data pipeline by its ID (GET), rather than every pipeline in the workspace.

Choose Fabric 202 when: the data pipeline's ID is already known and only that single pipeline's details are needed.
Choose this operation when: the ID isn't known yet, or the goal is to see every pipeline in the workspace, not just one.

### Fabric 203 — Items_UpdateDataPipeline

Sibling 203 changes the display name or description of one existing data pipeline (PATCH), rather than reading the workspace's pipeline list.

Choose Fabric 203 when: a specific data pipeline's display name or description needs to change.
Choose this operation when: nothing is being changed — the goal is simply to see what data pipelines exist.

### Fabric 204 — Items_GetDataPipelineDefinition

Sibling 204 retrieves the full definition payload (the pipeline's underlying content) of one specific data pipeline (POST getDefinition), not the summary properties of every pipeline.

Choose Fabric 204 when: the actual pipeline definition content for one specific pipeline is needed.
Choose this operation when: only the list of pipelines and their basic properties is needed, not the definition content of any one of them.

### Fabric 213 — Items_UpdateDataPipelineDefinition

Sibling 213 overwrites the full definition payload of one specific data pipeline (POST updateDefinition), rather than reading the workspace's pipeline list.

Choose Fabric 213 when: a specific data pipeline's underlying definition content needs to be replaced.
Choose this operation when: nothing is being changed — the goal is simply to see what data pipelines exist.
