---
plane: PowerBI
spotultra_id: "179"
operation_id: Datasets_TriggerQueryScaleOutSyncInGroup
capability: semantic-models/dataset-queries/trigger-query-scale-out-sync
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/sync
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 179 — Datasets_TriggerQueryScaleOutSyncInGroup

## 1. Forcing a team dataset's replicas current after a refresh

Right after a scheduled refresh completes on a large dataset that lives in a shared team workspace, an automation triggers a scale-out sync so read-only query replicas serve the newly refreshed data immediately.

## 2. Preparing a workspace dataset for a traffic spike

Ahead of an event expected to drive heavy report usage against a dataset in a specific workspace, an administrator triggers a sync of its read-only replicas so query load is served from current copies from the start.

## 3. Automating replica sync with a service principal

A scheduled automation running under a service principal triggers a scale-out sync for a dataset in a specific workspace as part of a broader data-refresh pipeline.
