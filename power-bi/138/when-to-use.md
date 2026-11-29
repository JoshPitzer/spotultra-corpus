---
plane: PowerBI
spotultra_id: "138"
operation_id: Groups_AssignToDataflowStorage
capability: workspaces-folders/dataflow-storage-assignment/assign-dataflow-storage
method: POST
path: /v1.0/myorg/groups/{groupId}/AssignToDataflowStorage
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 138 — Groups_AssignToDataflowStorage

## Use this when

- A workspace's dataflows need to store their data in a specific, already-enabled Power BI dataflow storage account instead of Power BI's internal storage.
- An organization standardizing on Azure Data Lake Storage Gen2 for dataflow data needs to link a workspace to the storage account that holds it.
- A workspace's dataflow storage account link needs to be cleared, so the workspace no longer points at any dataflow storage account.
- A workspace admin is setting up a new workspace's dataflow storage configuration as part of preparing it for dataflow authoring.
- A workspace's dataflow storage account needs to be changed to a different, already-enabled account than the one currently linked.
