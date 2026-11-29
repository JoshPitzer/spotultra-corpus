---
plane: PowerBI
spotultra_id: "172"
operation_id: Datasets_UpdateParametersInGroup
capability: semantic-models/dataset-datasources/update-parameters
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateParameters
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 172 — Datasets_UpdateParametersInGroup

## Use this when

- You own a dataset in a team or shared workspace whose queries reference a named parameter — such as a server name, database name, or date cutoff — and you need to change that parameter's value.
- You're promoting a workspace-owned dataset from a test environment to production by flipping an environment parameter rather than editing a raw connection string.
- An automation running under a service principal needs to update named parameters on a workspace dataset as part of a scheduled process.
- You need to update several named parameters on a group-workspace dataset in one call, up to 100 at a time.
- You've enabled enhanced dataset metadata on a workspace dataset and want to change a parameter's value, then refresh the dataset so the new value takes effect.
