---
plane: PowerBI
spotultra_id: "184"
operation_id: Datasets_RefreshDatasetInGroup
capability: semantic-models/dataset-refresh/refresh
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 184 — Datasets_RefreshDatasetInGroup

## Use this when

- You need a dataset in a specific team/group workspace updated right now, without waiting for its next scheduled refresh.
- You just fixed a data-source issue affecting a shared workspace dataset and want to immediately re-run a refresh to confirm the fix worked.
- You need to refresh only specific tables or partitions of a workspace dataset rather than the whole thing, using an enhanced refresh.
- You want to control how a workspace dataset's refresh behaves — timeout, retry count, or commit mode — beyond a basic refresh.
- You're automating on-demand refreshes for workspace datasets using a service principal profile.
- You're kicking off a refresh as part of a data pipeline targeting a workspace dataset and need the resulting `refreshId` to track it.
