---
plane: PowerBI
spotultra_id: "112"
operation_id: Datasets_CancelRefresh
capability: semantic-models/dataset-refresh/cancel-refresh
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 112 — Datasets_CancelRefresh

## 1. Stopping a refresh that's run far too long

An owner notices a refresh they triggered on their My-Workspace dataset has been running much longer than usual, well past its typical duration. They cancel it using its `refreshId` rather than continuing to wait.

## 2. Restarting after triggering the wrong parameters

After realizing a refresh was started with the wrong `type` or `objects` setting, the owner cancels it immediately so they can re-trigger a correctly configured refresh instead of waiting for the mistaken one to finish.

## 3. Freeing up resources during a source-system incident

While the underlying data source is experiencing an outage, an owner cancels an in-progress refresh that's clearly going to fail anyway, so it stops consuming capacity resources while the issue is resolved.
