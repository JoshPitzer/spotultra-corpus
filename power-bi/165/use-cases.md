---
plane: PowerBI
spotultra_id: "165"
operation_id: Datasets_UpdateDatasetInGroup
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 165 — Datasets_UpdateDatasetInGroup

## 1. Migrating a team dataset to large-storage mode

A shared dataset in a team workspace has grown too large for small-dataset storage. The dataset owner updates `targetStorageMode` to `PremiumFiles` so the team can keep adding data without hitting storage limits.

## 2. Scaling out queries for a busy shared dashboard

Report authors complain about slow load times on a heavily used dashboard backed by a shared dataset. The owner updates `queryScaleOutSettings` on the dataset in its workspace to increase `maxReadOnlyReplicas`.

## 3. Reverting a team dataset to standard storage

After a workspace archives most of its historical data, the dataset owner updates `targetStorageMode` back to `Abf` since the dataset no longer needs large-dataset storage.
