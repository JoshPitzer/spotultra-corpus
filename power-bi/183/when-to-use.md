---
plane: PowerBI
spotultra_id: "183"
operation_id: Datasets_GetRefreshHistoryInGroup
capability: semantic-models/dataset-refresh/get-refresh-history
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 183 — Datasets_GetRefreshHistoryInGroup

## Use this when

- You want to see whether a dataset in a specific team/group workspace has been refreshing successfully.
- You need to find the error code behind a failed refresh on a workspace dataset, and you have Write permissions on it.
- You want to know whether a workspace dataset's last refresh was scheduled, manual, or triggered via API.
- You need just the most recent refresh entries for a workspace dataset, using `$top`, rather than the full retained history.
- You're checking how many retry attempts a recent workspace refresh took before succeeding or failing.
- You're calling on behalf of a service principal profile and need a workspace dataset's refresh history as part of an automated health check.
