---
plane: Fabric
spotultra_id: "204"
operation_id: Items_GetDataPipelineDefinition
capability: data-factory/data-pipeline/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 204 — Items_GetDataPipelineDefinition

## 1. Backing up a pipeline's definition before editing it

Before making a risky change to a data pipeline, someone wants a copy of its current definition in case the change needs to be reversed. Getting the data pipeline's definition returns the exact activity content that can be restored later.

## 2. Copying a pipeline's structure into another workspace

A team wants to replicate a working pipeline into a second workspace without rebuilding it activity by activity. Getting the source pipeline's definition provides the content needed to create an equivalent pipeline elsewhere.

## 3. Reviewing what a pipeline actually does

A person inherits ownership of a pipeline and needs to understand its actual activities and logic, not just its name. Getting the data pipeline's definition returns the structural content that reveals what the pipeline does step by step.
