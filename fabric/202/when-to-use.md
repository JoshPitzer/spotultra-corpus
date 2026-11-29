---
plane: Fabric
spotultra_id: "202"
operation_id: Items_GetDataPipeline
capability: data-factory/data-pipeline/get
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 202 — Items_GetDataPipeline

## Use this when

- You already know a data pipeline's ID and want its current display name, description, or other properties.
- You need to confirm a specific data pipeline still exists.
- You want to check what sensitivity label or folder a particular data pipeline currently has.
- You're refreshing cached details for one specific pipeline after making a change elsewhere.
- You need to verify a data pipeline's properties before deciding whether to update or delete it.
- You want a single pipeline's details without pulling the entire workspace's pipeline list.
