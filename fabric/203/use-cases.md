---
plane: Fabric
spotultra_id: "203"
operation_id: Items_UpdateDataPipeline
capability: data-factory/data-pipeline/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 203 — Items_UpdateDataPipeline

## 1. Renaming a pipeline to match a new naming convention

A team adopts a new naming standard for their data pipelines and needs to rename an existing pipeline to match. Updating the data pipeline's display name changes the name in place without disturbing anything else about the pipeline.

## 2. Writing a clearer description after the pipeline's purpose changes

A pipeline originally built for one purpose has evolved to do something slightly different, and its old description no longer fits. Updating the data pipeline's description brings the documentation back in line with what the pipeline actually does.

## 3. Correcting a typo in a pipeline's name

Someone notices a data pipeline was created with a misspelled display name. Updating the data pipeline's display name fixes the typo without needing to delete and recreate the pipeline.
