---
plane: PowerBI
spotultra_id: "111"
operation_id: Datasets_RefreshDataset
capability: semantic-models/dataset-refresh/refresh
method: POST
path: /v1.0/myorg/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 111 — Datasets_RefreshDataset

## Use this when

- You need a My-Workspace dataset's data updated right now, without waiting for its next scheduled refresh.
- You just fixed a data-source issue and want to immediately re-run a refresh to confirm the fix worked.
- You need to refresh only specific tables or partitions of a My-Workspace dataset rather than the whole thing, using an enhanced refresh.
- You want to control how a refresh behaves — for example setting a timeout, retry count, or commit mode — beyond what a basic refresh allows.
- You want to be notified by email on refresh completion or failure for a one-off refresh you're triggering yourself.
- You're kicking off a refresh as part of a larger automated data-pipeline step and need the resulting `refreshId` to track it afterward.
