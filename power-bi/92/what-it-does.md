---
plane: PowerBI
spotultra_id: "92"
operation_id: Datasets_DeleteDataset
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 92 — Datasets_DeleteDataset

## Operation

DELETE `/v1.0/myorg/datasets/{datasetId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Removes one specific dataset from the caller's own My Workspace, using Power BI's classic REST API. Unlike the Fabric REST API's equivalent delete operation, no soft-delete/hard-delete distinction is documented here — the call simply deletes the named dataset.

## What it returns or changes

Removes the dataset from My Workspace, changing tenant state by deleting it. The response is 200 OK with no documented response body.

## Who can call it and at what scope

Scoped to a single dataset in the caller's own My Workspace — there is no way to target a different user's My Workspace or a named workspace with this call. The required scope is `Dataset.ReadWrite.All`.

## Limitations

None stated.
