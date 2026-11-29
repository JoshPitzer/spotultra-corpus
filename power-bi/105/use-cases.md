---
plane: PowerBI
spotultra_id: "105"
operation_id: Datasets_GetParameters
capability: semantic-models/dataset-datasources/get-parameters
method: GET
path: /v1.0/myorg/datasets/{datasetId}/parameters
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 105 — Datasets_GetParameters

## 1. Checking a dataset's current parameter values before an update

Before setting a new value for a `ServerName` parameter on a personal dataset, the owner calls this operation to confirm the exact current value and parameter name, avoiding a mismatched update.

## 2. Verifying a parameter update took effect

After updating a `MaxId` parameter on a personal dataset and refreshing it, the owner calls this operation again to confirm the parameter's `currentValue` now reflects the new setting.

## 3. Reviewing suggested values for a parameter

A dataset owner wants to know what values are recommended for a parameter before choosing one. This operation returns each parameter's `suggestedValues`, letting the owner pick a valid option for a personal dataset.
