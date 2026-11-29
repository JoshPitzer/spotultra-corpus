---
plane: PowerBI
spotultra_id: "185"
operation_id: Datasets_CancelRefreshInGroup
capability: semantic-models/dataset-refresh/cancel-refresh
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 185 — Datasets_CancelRefreshInGroup

## 1. Stopping a shared dataset's refresh that's run far too long

A workspace admin notices a refresh on a shared dataset has been running much longer than usual. They cancel it using its `refreshId` rather than letting it continue indefinitely.

## 2. Restarting after triggering the wrong parameters on a workspace dataset

After realizing an enhanced refresh on a workspace dataset was started with the wrong `objects` setting, an admin cancels it immediately so they can re-trigger a correctly configured refresh.

## 3. Automating cancellation during an incident

A monitoring process running as a service principal profile detects a workspace refresh that's exceeded an expected duration threshold and cancels it automatically, freeing up capacity resources.
