---
plane: PowerBI
spotultra_id: "106"
operation_id: Datasets_TriggerQueryScaleOutSync
capability: semantic-models/dataset-queries/trigger-query-scale-out-sync
method: POST
path: /v1.0/myorg/datasets/{datasetId}/queryScaleOut/sync
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 106 — Datasets_TriggerQueryScaleOutSync

## 1. Forcing replicas current right after a refresh

Immediately after a scheduled refresh completes on a large dataset, an automation triggers a scale-out sync so that read-only query replicas serve the newly refreshed data without waiting for the next automatic sync cycle.

## 2. Preparing for a spike in report traffic

Before a scheduled event expected to drive heavy report usage, an administrator triggers a sync of the dataset's read-only replicas so query load is served from fully up-to-date copies from the start.

## 3. Diagnosing stale query results

A user notices report results seem out of date and, after checking that a sync hasn't happened recently, triggers an explicit sync to bring the read-only replicas current and rule out replica staleness as the cause.
