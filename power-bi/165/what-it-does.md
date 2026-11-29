---
plane: PowerBI
spotultra_id: "165"
operation_id: Datasets_UpdateDatasetInGroup
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 165 — Datasets_UpdateDatasetInGroup

## Operation

PATCH `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Updates two narrow, infrastructure-level settings of a specific dataset in a named workspace (a "group"), using Power BI's classic REST API: `targetStorageMode` (large-dataset storage such as `PremiumFiles`, or small-dataset storage such as `Abf`) and `queryScaleOutSettings` (auto-sync of read-only replicas and the maximum replica count). As with the My-Workspace variant, the request body accepts only these two fields — it cannot rename the dataset, change its description, or alter its schema.

## What it returns or changes

Changes the target dataset's storage mode and/or query scale-out configuration within the named workspace. The response is 200 OK with no documented response body.

## Who can call it and at what scope

Scoped to a single dataset in the specific named workspace given by `groupId`, not My Workspace. The caller must be the dataset's owner. The required scope is `Dataset.ReadWrite.All`.

## Limitations

Only `targetStorageMode` and `queryScaleOutSettings` can be changed through this call; no other dataset properties are documented as updatable here.
