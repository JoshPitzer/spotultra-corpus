---
plane: Fabric
spotultra_id: "200"
operation_id: Items_CreateDataPipeline
capability: data-factory/data-pipeline/create
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 200 — Items_CreateDataPipeline

## Use this when

- You need to set up a brand-new data pipeline in a workspace.
- You want to create a data pipeline and immediately give it its activities and content, not just an empty shell.
- You're provisioning a data pipeline as part of automating workspace setup.
- You want to place a new data pipeline into a specific folder within a workspace as you create it.
- You need to create a data pipeline that carries a particular sensitivity label from the moment it exists.
- You're migrating or replicating a pipeline's definition into a new workspace by creating a fresh pipeline with that content.
