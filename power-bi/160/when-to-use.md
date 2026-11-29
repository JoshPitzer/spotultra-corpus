---
plane: PowerBI
spotultra_id: "160"
operation_id: Datasets_GetDatasetsInGroup
capability: semantic-models/semantic-model/list
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 160 — Datasets_GetDatasetsInGroup

## Use this when

- You need to see every dataset in a specific, named team workspace, not the caller's personal My Workspace.
- Your integration already talks to the classic Power BI REST API and needs a group-scoped listing.
- You're calling on behalf of a service principal profile in a Power BI Embedded multi-tenancy setup and need the datasets available in a tenant's workspace.
- You need each dataset's `id` in a named workspace so you can retrieve, update, or delete it next.
- You want to check whether a dataset with a given name already exists in a shared workspace before creating a new one there.
- You're aware the response detail depends on your permission level per dataset and you want the full fields for datasets you have Write access to.
