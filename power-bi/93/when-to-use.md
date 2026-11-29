---
plane: PowerBI
spotultra_id: "93"
operation_id: Datasets_GetDataset
capability: semantic-models/semantic-model/get
method: GET
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 93 — Datasets_GetDataset

## Use this when

- You already know a dataset's ID within your own My Workspace and want that one dataset's details.
- You need to check whether a specific dataset in My Workspace requires an on-premises gateway or effective identity before pushing data to it.
- You want to confirm a dataset created earlier in My Workspace still exists and is refreshable.
- Your integration already talks to the classic Power BI REST API and needs a single-item lookup scoped to the caller's own workspace, not a named group.
