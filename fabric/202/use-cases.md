---
plane: Fabric
spotultra_id: "202"
operation_id: Items_GetDataPipeline
capability: data-factory/data-pipeline/get
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 202 — Items_GetDataPipeline

## 1. Confirming a pipeline's current name and description

Someone has a data pipeline's ID from an earlier operation and wants to confirm its current display name and description before referencing it in a report. Getting the data pipeline returns exactly those properties for that one pipeline.

## 2. Checking a pipeline's sensitivity label before sharing it

Before pointing a colleague to a specific data pipeline, a person wants to verify what sensitivity label is currently applied to it. Getting the data pipeline surfaces its current `sensitivityLabel` field.

## 3. Verifying a pipeline still exists before referencing it

An automated process holds a data pipeline's ID from a prior run and needs to confirm the pipeline hasn't been deleted before it references that ID again. Getting the data pipeline either returns its properties, confirming it exists, or returns an `ItemNotFound` error if it doesn't.
