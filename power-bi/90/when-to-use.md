---
plane: PowerBI
spotultra_id: "90"
operation_id: Datasets_GetDatasets
capability: semantic-models/semantic-model/list
method: GET
path: /v1.0/myorg/datasets
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 90 — Datasets_GetDatasets

## Use this when

- You want to see every dataset that sits in your own My Workspace, not a shared team workspace.
- Your integration already talks to the classic Power BI REST API and you want to stay on that surface.
- You're checking whether a push dataset you created earlier in My Workspace is still there.
- You need each My-Workspace dataset's `id` so you can retrieve, update, or delete it by ID next.
- You're auditing personal (non-shared) datasets a user has created outside of any team workspace.
