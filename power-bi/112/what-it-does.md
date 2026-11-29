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

This operation cancels a specific refresh operation that is currently running against a dataset in the caller's own "My Workspace". It targets one identified, in-progress refresh — the `refreshId` returned when that refresh was triggered — rather than acting on the dataset's schedule or affecting any other refresh.

The dataset it targets is one in the caller's own "My Workspace" rather than a group workspace, because the request path addresses the dataset directly with no `groups/{groupId}` segment.

## What it returns or changes

This is a write: it stops the identified refresh operation from continuing. A successful call returns 200 OK with no response body. There is no request body — both the dataset and the refresh being cancelled are identified entirely by the path.

## Who can call it and at what scope

The action is scoped to a single refresh operation on a single dataset that lives in the caller's own "My Workspace" — not a dataset in a specific group/workspace. The caller needs the delegated scope Dataset.ReadWrite.All.

## Limitations

None stated.
