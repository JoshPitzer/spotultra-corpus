---
plane: PowerBI
spotultra_id: "94"
operation_id: Datasets_UpdateDataset
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 94 — Datasets_UpdateDataset

## Use this when

- You own a dataset in My Workspace that has outgrown its current storage mode and needs to move to large-dataset storage.
- You want to shrink a dataset back to small-dataset storage mode after data volume has decreased.
- You need to enable or tune automatic query scale-out replica syncing on a dataset you own in My Workspace.
- You want to cap or automate the number of read-only replicas Power BI maintains for query scale-out on a personal dataset.
- You already own the dataset and only need to touch its storage/scale-out configuration, not its name, schema, or content.
