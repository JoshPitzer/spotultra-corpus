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

Changes supported storage or query-scale-out settings of the model identified by dataset ID. Only query-scale-out automatic synchronization was independently changed in the live scope verification; storage-mode behavior was not exercised. The individual route omits a workspace parameter. Although the published description refers to My Workspace, an independent actual write also succeeded for a resource whose named-workspace ownership was verified separately. Caller permissions still apply; this does not establish arbitrary cross-workspace access.

## What it returns or changes

Changes the target dataset's storage mode and/or query scale-out configuration. The response is 200 OK with no documented response body — the caller doesn't get the updated dataset object back and would need a separate get call to confirm the new values.

## Who can call it and at what scope

Requires `Dataset.ReadWrite.All` and the necessary access to the selected resources. The caller must own the model. The verified individual write accepted an accessible named-workspace resource. Use PowerBI 165 when the request should address the resource with an explicit workspace ID.

## Limitations

Only `targetStorageMode` and `queryScaleOutSettings` can be changed through this call; no other dataset properties are documented as updatable here.
