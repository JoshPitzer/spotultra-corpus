---
plane: PowerBI
spotultra_id: "105"
operation_id: Datasets_GetParameters
capability: semantic-models/dataset-datasources/get-parameters
method: GET
path: /v1.0/myorg/datasets/{datasetId}/parameters
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 105 — Datasets_GetParameters

## Use this when

- You need to see what named query parameters a dataset, in My workspace or another workspace, exposes before changing any of them.
- You want to confirm the current value of a personal dataset's parameter, for example after a scheduled update ran.
- You need a parameter's exact name, type, and whether it's required, to build a correct update-parameters request.
- You're reviewing a dataset's suggested parameter values before choosing a new one to set.
- You're auditing a personal dataset's configuration and want a full list of its parameters and their current values in one call.
