---
plane: PowerBI
spotultra_id: "94"
operation_id: Datasets_UpdateDataset
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 94 — Datasets_UpdateDataset

## 1. Moving a growing dataset to large-storage mode

A personal dataset in My Workspace has grown past the size that small-dataset storage comfortably supports. The owner updates `targetStorageMode` to `PremiumFiles` so it can keep growing without hitting storage limits.

## 2. Tuning read replicas for a heavily queried dataset

A dataset owner notices report query performance lagging on a busy personal dataset and updates `queryScaleOutSettings` to increase `maxReadOnlyReplicas`, letting Power BI spread query load across more replicas.

## 3. Reverting a dataset to small-dataset storage

After archiving most of the historical data in a personal dataset, the owner updates `targetStorageMode` back to `Abf` since the dataset no longer needs large-dataset storage.
