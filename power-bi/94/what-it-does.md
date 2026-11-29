---
plane: PowerBI
spotultra_id: "94"
operation_id: Datasets_UpdateDataset
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 94 — Datasets_UpdateDataset

## Operation

PATCH `/v1.0/myorg/datasets/{datasetId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Updates two narrow, infrastructure-level settings of a specific dataset in the caller's own My Workspace, using Power BI's classic REST API: `targetStorageMode` (which controls whether the dataset uses large-dataset storage such as `PremiumFiles`, or small-dataset storage such as `Abf`) and `queryScaleOutSettings` (which controls whether read-only replicas are automatically synced, and how many are allowed). The request body accepts only these two fields — it cannot rename the dataset, change its description, or alter its schema.

## What it returns or changes

Changes the target dataset's storage mode and/or query scale-out configuration. The response is 200 OK with no documented response body — the caller doesn't get the updated dataset object back and would need a separate get call to confirm the new values.

## Who can call it and at what scope

Scoped to a single dataset in the caller's own My Workspace. The caller must be the dataset's owner. The required scope is `Dataset.ReadWrite.All`.

## Limitations

Only `targetStorageMode` and `queryScaleOutSettings` can be changed through this call; no other dataset properties are documented as updatable here.
