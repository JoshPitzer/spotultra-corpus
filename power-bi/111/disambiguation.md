---
plane: PowerBI
spotultra_id: "111"
operation_id: Datasets_RefreshDataset
capability: semantic-models/dataset-refresh/refresh
method: POST
path: /v1.0/myorg/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 111 — Datasets_RefreshDataset

## Commonly confused with

### PowerBI 184 — Datasets_RefreshDatasetInGroup

This triggers the identical kind of refresh, but for a dataset that lives in a specific group/workspace addressed by `groupId`, rather than the caller's own "My Workspace".

Choose PowerBI 184 when: the dataset you need refreshed lives in a specific group/workspace.
Choose this operation when: the dataset lives in the caller's own "My Workspace".

### PowerBI 110 — Datasets_GetRefreshHistory

This reads past refresh events for a My-Workspace dataset, rather than starting a new one.

Choose PowerBI 110 when: the goal is to see what refreshes have already run.
Choose this operation when: the goal is to start a refresh right now.

### PowerBI 183 — Datasets_GetRefreshHistoryInGroup

This reads past refresh events for a dataset in a group/workspace, rather than starting a new one.

Choose PowerBI 183 when: the goal is to see past refresh events for a workspace dataset.
Choose this operation when: the goal is to start a refresh right now on a My-Workspace dataset.

### PowerBI 112 — Datasets_CancelRefresh

This cancels a refresh already in progress on a My-Workspace dataset — the inverse of starting one.

Choose PowerBI 112 when: the goal is to stop a refresh that is currently running.
Choose this operation when: the goal is to start a new refresh.

### PowerBI 185 — Datasets_CancelRefreshInGroup

This cancels a refresh already in progress on a dataset in a group/workspace — the inverse of starting one.

Choose PowerBI 185 when: the goal is to stop a running refresh on a workspace dataset.
Choose this operation when: the goal is to start a new refresh on a My-Workspace dataset.

### PowerBI 113 — Datasets_GetRefreshExecutionDetails

This reads diagnostics of a refresh that has already been triggered, identified by its `refreshId`, rather than starting a new one.

Choose PowerBI 113 when: the goal is to check on a refresh you've already started.
Choose this operation when: the goal is to start the refresh in the first place.

### PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

This reads diagnostics of an already-triggered refresh for a dataset in a group/workspace, rather than starting a new one.

Choose PowerBI 186 when: the goal is to check on a workspace refresh you've already started.
Choose this operation when: the goal is to start a new refresh on a My-Workspace dataset.

### PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

This reads the recurring DirectQuery/LiveConnection cache-refresh schedule for a My-Workspace dataset, rather than starting a one-time refresh right now.

Choose PowerBI 102 when: the goal is to see the configured recurring cadence, not to refresh immediately.
Choose this operation when: the goal is to refresh the dataset right now, independent of its schedule.

### PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

This reads the recurring DirectQuery schedule for a dataset in a group/workspace, rather than starting an immediate refresh.

Choose PowerBI 175 when: the goal is to see the configured DirectQuery refresh cadence.
Choose this operation when: the goal is to refresh a My-Workspace dataset right now.

### PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

This changes the recurring DirectQuery schedule for a My-Workspace dataset, rather than triggering one immediate refresh.

Choose PowerBI 103 when: the goal is to change how often future refreshes happen automatically.
Choose this operation when: the goal is a single refresh right now.

### PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

This changes the recurring DirectQuery schedule for a dataset in a group/workspace, rather than triggering one immediate refresh.

Choose PowerBI 176 when: the goal is to change the recurring cadence for a workspace dataset.
Choose this operation when: the goal is a single refresh right now on a My-Workspace dataset.

### PowerBI 108 — Datasets_GetRefreshSchedule

This reads the recurring standard import-mode refresh schedule for a My-Workspace dataset, rather than starting an immediate refresh.

Choose PowerBI 108 when: the goal is to see the configured scheduled-refresh setting.
Choose this operation when: the goal is to refresh the dataset right now.

### PowerBI 181 — Datasets_GetRefreshScheduleInGroup

This reads the recurring standard refresh schedule for a dataset in a group/workspace, rather than starting an immediate refresh.

Choose PowerBI 181 when: the goal is to see the configured scheduled-refresh setting for a workspace dataset.
Choose this operation when: the goal is to refresh a My-Workspace dataset right now.

### PowerBI 109 — Datasets_UpdateRefreshSchedule

This changes the recurring standard refresh schedule for a My-Workspace dataset, rather than triggering one immediate refresh.

Choose PowerBI 109 when: the goal is to change when future automatic refreshes happen.
Choose this operation when: the goal is a single refresh right now.

### PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

This changes the recurring standard refresh schedule for a dataset in a group/workspace, rather than triggering one immediate refresh.

Choose PowerBI 182 when: the goal is to change the recurring schedule for a workspace dataset.
Choose this operation when: the goal is a single refresh right now on a My-Workspace dataset.
