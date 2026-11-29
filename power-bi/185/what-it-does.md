---
plane: PowerBI
spotultra_id: "185"
operation_id: Datasets_CancelRefreshInGroup
capability: semantic-models/dataset-refresh/cancel-refresh
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 185 — Datasets_CancelRefreshInGroup

## Operation

DELETE `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation cancels a specific refresh operation that is currently running against a dataset that lives in a named group workspace. It targets one identified, in-progress refresh — the `refreshId` returned when that refresh was triggered — rather than acting on the dataset's schedule or affecting any other refresh.

The request path addresses the workspace explicitly through `groupId` before the dataset id, so it targets a dataset in a specific, named group/workspace — not the caller's own "My Workspace".

## What it returns or changes

This is a write: it stops the identified refresh operation from continuing. A successful call returns 200 OK with no response body. There is no request body — the workspace, dataset, and refresh being cancelled are identified entirely by the path.

## Who can call it and at what scope

The action is scoped to a single refresh operation on a single dataset that lives in the specific group/workspace identified by `groupId` — not the caller's own "My Workspace". The caller needs the delegated scope Dataset.ReadWrite.All. This call can also be made by a service principal profile.

## Limitations

None stated.
