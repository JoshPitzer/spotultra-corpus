---
plane: PowerBI
spotultra_id: "110"
operation_id: Datasets_GetRefreshHistory
capability: semantic-models/dataset-refresh/get-refresh-history
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 110 — Datasets_GetRefreshHistory

## Use this when

- You want to see whether a My-Workspace dataset's recent refreshes succeeded, failed, or are still in progress.
- You need to find the error code behind a failed refresh on a dataset you own.
- You want to know whether a My-Workspace dataset's last refresh was triggered by its schedule, a manual click, or an API call.
- You need just the most recent refresh entry or a handful of recent entries, using `$top`, rather than the full retained history.
- You're checking how many attempts a recent refresh took before it succeeded or ultimately failed.
- You want to confirm a refresh you just triggered is now showing up in the dataset's history.
