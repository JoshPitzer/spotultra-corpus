---
plane: PowerBI
spotultra_id: "112"
operation_id: Datasets_CancelRefresh
capability: semantic-models/dataset-refresh/cancel-refresh
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 112 — Datasets_CancelRefresh

## Operation

DELETE `/v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Cancels the specific running refresh identified by dataset ID and refresh ID. It does not cancel other jobs or change the refresh schedule. The individual route omits a workspace parameter. Although the published description refers to My Workspace, an independent actual write also succeeded for a resource whose named-workspace ownership was verified separately. Caller permissions still apply; this does not establish arbitrary cross-workspace access.

## What it returns or changes

This is a write: it stops the identified refresh operation from continuing. A successful call returns 200 OK with no response body. There is no request body — both the dataset and the refresh being cancelled are identified entirely by the path.

## Who can call it and at what scope

Requires `Dataset.ReadWrite.All` and the necessary access to the selected resources. The verified individual write accepted an accessible named-workspace resource. Use PowerBI 185 when the request should address the resource with an explicit workspace ID.

## Limitations

None stated.
