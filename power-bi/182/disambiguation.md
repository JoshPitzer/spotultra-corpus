---
plane: PowerBI
spotultra_id: "182"
operation_id: Datasets_UpdateRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

## Commonly confused with

### PowerBI 109 — Datasets_UpdateRefreshSchedule

This writes the identical standard import-mode refresh schedule, but for a dataset in the caller's own "My Workspace" rather than a specific named group/workspace.

Choose PowerBI 109 when: the dataset whose schedule you're changing lives in the caller's own "My Workspace".
Choose this operation when: the dataset lives in a specific group/workspace identified by `groupId`.

### PowerBI 181 — Datasets_GetRefreshScheduleInGroup

This only reads the current standard schedule for the same workspace dataset, without changing it.

Choose PowerBI 181 when: the goal is only to view the current standard schedule for a workspace dataset.
Choose this operation when: the goal is to change the workspace dataset's standard schedule.

### PowerBI 108 — Datasets_GetRefreshSchedule

This only reads the standard schedule, and for a dataset in "My Workspace" rather than a group/workspace.

Choose PowerBI 108 when: the goal is only to view a My-Workspace dataset's standard schedule.
Choose this operation when: the goal is to change a workspace dataset's standard schedule.

### PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

This reads the DirectQuery-specific cache-refresh schedule for a My-Workspace dataset, a different resource and scope than this operation.

Choose PowerBI 102 when: the dataset is DirectQuery or LiveConnection in "My Workspace".
Choose this operation when: the dataset is a standard import-mode dataset in a group/workspace.

### PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

This reads the DirectQuery-specific schedule for a dataset in a group/workspace, a different resource than the standard schedule this operation writes.

Choose PowerBI 175 when: the dataset is DirectQuery or LiveConnection.
Choose this operation when: the dataset is a standard import-mode dataset.

### PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

This writes the DirectQuery-specific schedule for a My-Workspace dataset, a different resource and scope than this operation.

Choose PowerBI 103 when: the dataset is DirectQuery or LiveConnection in "My Workspace".
Choose this operation when: the dataset is a standard import-mode dataset in a group/workspace.

### PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

This writes the DirectQuery-specific schedule for a dataset in a group/workspace, a different resource than the standard schedule this operation writes.

Choose PowerBI 176 when: the dataset is DirectQuery or LiveConnection.
Choose this operation when: the dataset is a standard import-mode dataset.

### PowerBI 110 — Datasets_GetRefreshHistory

This reads the list of PAST refresh events for a My-Workspace dataset, not a recurring schedule.

Choose PowerBI 110 when: the goal is to see what refreshes have already run on a My-Workspace dataset.
Choose this operation when: the goal is to change the recurring standard schedule for a workspace dataset.

### PowerBI 183 — Datasets_GetRefreshHistoryInGroup

This reads the past refresh-event history for a dataset in a group/workspace, not the recurring schedule this operation writes.

Choose PowerBI 183 when: the goal is to see what refreshes have already run and their outcomes.
Choose this operation when: the goal is to change the recurring cadence for future refreshes.

### PowerBI 111 — Datasets_RefreshDataset

This triggers a brand-new, immediate refresh of a My-Workspace dataset right now, rather than changing a recurring schedule.

Choose PowerBI 111 when: the goal is to refresh a My-Workspace dataset immediately, one time.
Choose this operation when: the goal is to change a workspace dataset's recurring standard schedule.

### PowerBI 184 — Datasets_RefreshDatasetInGroup

This triggers an immediate refresh of a dataset in a group/workspace right now, rather than changing the recurring schedule this operation writes.

Choose PowerBI 184 when: the goal is to refresh the dataset immediately, one time.
Choose this operation when: the goal is to change the recurring cadence at which future refreshes happen.

### PowerBI 112 — Datasets_CancelRefresh

This cancels an in-progress refresh, identified by its `refreshId`, on a My-Workspace dataset — unrelated to the recurring schedule.

Choose PowerBI 112 when: the goal is to stop a refresh that is currently running.
Choose this operation when: the goal is to change a workspace dataset's recurring standard schedule.

### PowerBI 185 — Datasets_CancelRefreshInGroup

This cancels an in-progress refresh on a dataset in a group/workspace, unrelated to the recurring schedule this operation writes.

Choose PowerBI 185 when: the goal is to stop a refresh that is currently running.
Choose this operation when: the goal is to change the recurring schedule.

### PowerBI 113 — Datasets_GetRefreshExecutionDetails

This reads detailed diagnostics for ONE specific refresh execution on a My-Workspace dataset, not a recurring schedule.

Choose PowerBI 113 when: the goal is to inspect one specific refresh execution's outcome.
Choose this operation when: the goal is to change a workspace dataset's recurring standard schedule.

### PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

This reads the detailed diagnostics of one specific refresh execution for a dataset in a group/workspace, identified by `refreshId`, not the recurring schedule this operation writes.

Choose PowerBI 186 when: the goal is to inspect one specific refresh execution's details.
Choose this operation when: the goal is to change the recurring standard schedule for a workspace dataset.
