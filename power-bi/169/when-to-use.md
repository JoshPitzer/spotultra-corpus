---
plane: PowerBI
spotultra_id: "169"
operation_id: Datasets_SetAllDatasetConnectionsInGroup
capability: semantic-models/dataset-gateways/set-all-connections
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.SetAllConnections
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 169 — Datasets_SetAllDatasetConnectionsInGroup

## Use this when

- You're maintaining an older SQL DirectQuery dataset in a team or shared workspace that was already integrated against this deprecated call and haven't yet migrated it.
- You need to replace an entire SQL DirectQuery dataset's connection string with a single new one, in one call, for a dataset in a specific group workspace that does not use enhanced dataset metadata.
- You're following legacy documentation or scripts that reference `Default.SetAllConnections` for a workspace-owned SQL DirectQuery dataset and need to understand what that call does before replacing it.
