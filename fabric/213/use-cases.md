---
plane: Fabric
spotultra_id: "213"
operation_id: Items_UpdateDataPipelineDefinition
capability: data-factory/data-pipeline/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 213 — Items_UpdateDataPipelineDefinition

## 1. Deploying a new version of a pipeline's logic

A team has revised a data pipeline's activities in source control and needs those changes applied to the live pipeline item. Updating the data pipeline's definition replaces its content with the new version.

## 2. Restoring a pipeline from a saved backup

A pipeline's activities were accidentally broken by a bad edit, and a backup of the definition exists from before the mistake. Updating the data pipeline's definition with the backed-up content restores the pipeline to its earlier working state.

## 3. Promoting a tested pipeline into production

A pipeline definition has been validated in a test workspace and now needs to replace the definition of the corresponding pipeline in production. Updating the data pipeline's definition applies the tested content to the existing production pipeline item.
