---
plane: PowerBI
spotultra_id: "169"
operation_id: Datasets_SetAllDatasetConnectionsInGroup
capability: semantic-models/dataset-gateways/set-all-connections
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.SetAllConnections
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 169 — Datasets_SetAllDatasetConnectionsInGroup

## 1. Maintaining a legacy SQL DirectQuery integration in a shared workspace

A team has an older automation script written before enhanced dataset metadata existed, which already calls this deprecated operation to replace a workspace SQL DirectQuery dataset's connection string in one shot. This operation is what that script is actually invoking.

## 2. Replacing an entire connection string in one call for a workspace dataset

A dataset owner has a SQL DirectQuery dataset in a team workspace that doesn't use enhanced dataset metadata and needs the whole connection swapped to a new server and database in a single request, rather than field-by-field.

## 3. Understanding what an old script does before migrating away from it

Before rewriting a legacy connection-update script to use Update Parameters In Group or Update Datasources In Group as Microsoft recommends, an engineer needs to understand exactly what the deprecated `Default.SetAllConnections` call it currently uses actually changes for a workspace dataset.
