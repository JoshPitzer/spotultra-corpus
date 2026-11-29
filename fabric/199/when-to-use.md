---
plane: Fabric
spotultra_id: "199"
operation_id: Items_ListDataPipelines
capability: data-factory/data-pipeline/list
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 199 — Items_ListDataPipelines

## Use this when

- You want to see every data pipeline that exists in a workspace.
- You need to check whether a data pipeline with a particular name already exists in a workspace before creating one.
- You're building an inventory or catalog of the data pipelines a workspace contains.
- You want to find a data pipeline's ID so you can look up, change, or remove it later.
- You need to page through a large workspace's data pipelines a batch at a time.
- You want to list only the data pipelines directly in one folder, or narrow the listing to a specific folder and its subfolders.
