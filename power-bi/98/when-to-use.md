---
plane: PowerBI
spotultra_id: "98"
operation_id: Datasets_SetAllDatasetConnections
capability: semantic-models/dataset-gateways/set-all-connections
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.SetAllConnections
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 98 — Datasets_SetAllDatasetConnections

## Use this when

- You're maintaining an older SQL DirectQuery dataset in your own My workspace that was already integrated against this deprecated call and haven't yet migrated it.
- You need to replace an entire SQL DirectQuery dataset's connection string with a single new one, in one call, on a dataset that does not use enhanced dataset metadata.
- You're following legacy documentation or scripts that reference `Default.SetAllConnections` for a personal SQL DirectQuery dataset and need to understand what that call does before replacing it.
