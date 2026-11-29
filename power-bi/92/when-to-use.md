---
plane: PowerBI
spotultra_id: "92"
operation_id: Datasets_DeleteDataset
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 92 — Datasets_DeleteDataset

## Use this when

- You want to remove a dataset you created in your own My Workspace and no longer need.
- You're cleaning up test push datasets you created personally, outside any shared team workspace.
- Your integration already talks to the classic Power BI REST API and needs to delete a dataset by ID from My Workspace.
- You're done with a dataset used for a one-off personal report and want it gone.
