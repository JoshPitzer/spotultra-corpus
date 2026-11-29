---
plane: PowerBI
spotultra_id: "163"
operation_id: Datasets_DeleteDatasetInGroup
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 163 — Datasets_DeleteDatasetInGroup

## Use this when

- You want to remove a dataset from a specific, named team workspace rather than My Workspace.
- You're calling on behalf of a service principal profile in a Power BI Embedded multi-tenancy setup and need to remove a customer's dataset.
- You're decommissioning a shared workspace and need to clean up its datasets before removing the workspace itself.
- Your integration already talks to the classic Power BI REST API and needs to delete a dataset by ID from a named workspace.
