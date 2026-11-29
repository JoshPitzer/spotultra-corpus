---
plane: PowerBI
spotultra_id: "185"
operation_id: Datasets_CancelRefreshInGroup
capability: semantic-models/dataset-refresh/cancel-refresh
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 185 — Datasets_CancelRefreshInGroup

## Commonly confused with

### PowerBI 112 — Datasets_CancelRefresh

This cancels the identical kind of in-progress refresh, but for a dataset in the caller's own "My Workspace" rather than a specific named group/workspace.

Choose PowerBI 112 when: the dataset whose refresh you're cancelling lives in the caller's own "My Workspace".
Choose this operation when: the dataset lives in a specific group/workspace identified by `groupId`.

### PowerBI 184 — Datasets_RefreshDatasetInGroup

This starts a refresh on a dataset in a group/workspace — the inverse action of this operation, which stops one already running.

Choose PowerBI 184 when: the goal is to start a new refresh on a workspace dataset.
Choose this operation when: the goal is to stop a refresh that is currently running.

### PowerBI 111 — Datasets_RefreshDataset

This starts a refresh on a My-Workspace dataset — the inverse action of this operation.

Choose PowerBI 111 when: the goal is to start a new refresh on a My-Workspace dataset.
Choose this operation when: the goal is to stop a refresh currently running on a workspace dataset.

### PowerBI 183 — Datasets_GetRefreshHistoryInGroup

This reads past refresh events for a dataset in a group/workspace, rather than acting on one currently in progress.

Choose PowerBI 183 when: the goal is to review refreshes that already finished.
Choose this operation when: the goal is to stop one that is currently running.

### PowerBI 110 — Datasets_GetRefreshHistory

This reads past refresh events for a My-Workspace dataset, rather than acting on one currently in progress.

Choose PowerBI 110 when: the goal is to review past refresh events for a My-Workspace dataset.
Choose this operation when: the goal is to stop a refresh currently running on a workspace dataset.

### PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

This reads the diagnostic details of a refresh on a workspace dataset, identified by the same kind of `refreshId`, without stopping it — useful for confirming a refresh is actually stuck before deciding to cancel it.

Choose PowerBI 186 when: the goal is to inspect a workspace refresh's status before deciding what to do.
Choose this operation when: the goal is to stop the refresh outright.

### PowerBI 113 — Datasets_GetRefreshExecutionDetails

This reads the diagnostic details of a refresh on a My-Workspace dataset, without stopping it.

Choose PowerBI 113 when: the goal is to inspect a My-Workspace refresh's status before acting.
Choose this operation when: the goal is to stop a refresh currently running on a workspace dataset.

### PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

This reads the recurring DirectQuery/LiveConnection cache-refresh schedule for a My-Workspace dataset, unrelated to cancelling a running refresh.

Choose PowerBI 102 when: the goal is to see the configured recurring cadence.
Choose this operation when: the goal is to stop a refresh currently running on a workspace dataset.

### PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

This reads the recurring DirectQuery schedule for a dataset in a group/workspace, unrelated to cancelling a running refresh.

Choose PowerBI 175 when: the goal is to see the configured DirectQuery refresh cadence.
Choose this operation when: the goal is to stop a refresh that is currently running.

### PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

This changes the recurring DirectQuery schedule for a My-Workspace dataset, unrelated to cancelling a running refresh.

Choose PowerBI 103 when: the goal is to change future automatic refresh cadence.
Choose this operation when: the goal is to stop a refresh currently running on a workspace dataset.

### PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

This changes the recurring DirectQuery schedule for a dataset in a group/workspace, unrelated to cancelling a running refresh.

Choose PowerBI 176 when: the goal is to change the recurring cadence for a workspace dataset.
Choose this operation when: the goal is to stop a refresh that is currently running.

### PowerBI 108 — Datasets_GetRefreshSchedule

This reads the recurring standard import-mode refresh schedule for a My-Workspace dataset, unrelated to cancelling a running refresh.

Choose PowerBI 108 when: the goal is to see the configured scheduled-refresh setting.
Choose this operation when: the goal is to stop a refresh currently running on a workspace dataset.

### PowerBI 181 — Datasets_GetRefreshScheduleInGroup

This reads the recurring standard refresh schedule for a dataset in a group/workspace, unrelated to cancelling a running refresh.

Choose PowerBI 181 when: the goal is to see the configured scheduled-refresh setting for a workspace dataset.
Choose this operation when: the goal is to stop a refresh that is currently running.

### PowerBI 109 — Datasets_UpdateRefreshSchedule

This changes the recurring standard refresh schedule for a My-Workspace dataset, unrelated to cancelling a running refresh.

Choose PowerBI 109 when: the goal is to change when future automatic refreshes happen.
Choose this operation when: the goal is to stop a refresh currently running on a workspace dataset.

### PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

This changes the recurring standard refresh schedule for a dataset in a group/workspace, unrelated to cancelling a running refresh.

Choose PowerBI 182 when: the goal is to change the recurring schedule for a workspace dataset.
Choose this operation when: the goal is to stop a refresh that is currently running.
