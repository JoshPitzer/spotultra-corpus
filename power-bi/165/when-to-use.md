---
plane: PowerBI
spotultra_id: "165"
operation_id: Datasets_UpdateDatasetInGroup
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 165 — Datasets_UpdateDatasetInGroup

## Use this when

- You own a dataset in a shared, named workspace that has outgrown its current storage mode and needs to move to large-dataset storage.
- You want to shrink a team dataset back to small-dataset storage mode after data volume has decreased.
- You need to enable or tune automatic query scale-out replica syncing on a dataset you own in a team workspace.
- You want to cap or automate the number of read-only replicas Power BI maintains for query scale-out on a shared dataset.
- You already own the dataset in the named workspace and only need to touch its storage/scale-out configuration, not its name, schema, or content.
