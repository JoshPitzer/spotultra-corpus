---
plane: PowerBI
spotultra_id: "178"
operation_id: Datasets_GetParametersInGroup
capability: semantic-models/dataset-datasources/get-parameters
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/parameters
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 178 — Datasets_GetParametersInGroup

## Use this when

- You need to see what named query parameters a dataset in a specific team or shared workspace exposes before changing any of them.
- You want to confirm the current value of a workspace dataset's parameter, for example after a scheduled update ran.
- You need a parameter's exact name, type, and whether it's required, to build a correct update-parameters-in-group request.
- You're building an automation with a service principal that first needs to read a workspace dataset's parameters before updating them.
- You're auditing a workspace-owned dataset's configuration and want a full list of its parameters and their current values in one call.
