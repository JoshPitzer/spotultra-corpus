---
plane: Fabric
spotultra_id: "474"
operation_id: Items_ListMLModels
capability: ml/ml-model/list
method: GET
path: /v1/workspaces/{workspaceId}/mlModels
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 474 — Items_ListMLModels

## Use this when

- You want to see every ML Model item currently registered in a workspace.
- You need to check whether a model with a particular name already exists in a workspace before creating one.
- You're building an inventory of the ML Models across a workspace's folder structure, including nested folders.
- You want to look only inside one specific folder of a workspace for ML Models, using its folder ID.
- You're paging through a workspace with many ML Models and need to fetch results in batches using a continuation token.
- You have viewer access to a workspace and want to browse its registered models without needing write permissions.
