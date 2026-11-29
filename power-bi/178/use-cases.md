---
plane: PowerBI
spotultra_id: "178"
operation_id: Datasets_GetParametersInGroup
capability: semantic-models/dataset-datasources/get-parameters
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/parameters
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 178 — Datasets_GetParametersInGroup

## 1. Checking a workspace dataset's current parameter values before an update

Before setting a new value for a `ServerName` parameter on a team dataset, the owner calls this operation to confirm the exact current value and parameter name in that group workspace, avoiding a mismatched update.

## 2. Verifying a service-principal-driven parameter update took effect

An automation running under a service principal updated a `DatabaseName` parameter on a workspace dataset. It calls this operation afterward to confirm the parameter's `currentValue` now reflects the new setting.

## 3. Reviewing suggested values for a workspace dataset's parameter

A workspace admin wants to know what values are recommended for a parameter before choosing one. This operation returns each parameter's `suggestedValues`, letting the admin pick a valid option for a dataset in that group workspace.
