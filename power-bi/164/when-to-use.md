---
plane: PowerBI
spotultra_id: "164"
operation_id: Datasets_GetDatasetInGroup
capability: semantic-models/semantic-model/get
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 164 — Datasets_GetDatasetInGroup

## Use this when

- You already know a dataset's ID within a specific, named team workspace and want just that dataset's details.
- You're calling on behalf of a service principal profile in a Power BI Embedded multi-tenancy setup and need one specific dataset's properties.
- You need to check whether a dataset in a shared workspace requires an on-premises gateway or effective identity before acting on it.
- You want the full detail on a dataset in a named workspace, which requires having Write permission on that dataset.
- Your integration already talks to the classic Power BI REST API and needs a single-item lookup scoped to a named workspace, not My Workspace.
