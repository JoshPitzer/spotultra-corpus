---
plane: PowerBI
spotultra_id: "109"
operation_id: Datasets_UpdateRefreshSchedule
capability: semantic-models/dataset-refresh/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 109 — Datasets_UpdateRefreshSchedule

## Commonly confused with

### PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

This writes the identical standard import-mode refresh schedule, but for a dataset that lives in a specific group/workspace addressed by `groupId`, rather than the caller's own "My Workspace".

Choose PowerBI 182 when: the dataset whose schedule you're changing lives in a specific group/workspace.
Choose this operation when: the dataset lives in the caller's own "My Workspace".

### PowerBI 108 — Datasets_GetRefreshSchedule

This only reads the current standard schedule for the same My-Workspace dataset, without changing it, and has no dataset-owner requirement.

Choose PowerBI 108 when: the goal is only to see the current standard refresh schedule, not change it.
Choose this operation when: the goal is to enable, disable, or reschedule the My-Workspace dataset's standard refresh.

### PowerBI 181 — Datasets_GetRefreshScheduleInGroup

This only reads the standard schedule, and for a dataset in a group/workspace rather than "My Workspace".

Choose PowerBI 181 when: the goal is only to view a workspace dataset's standard schedule.
Choose this operation when: the goal is to change a My-Workspace dataset's standard schedule.

### PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

This reads the DIRECTQUERY-specific cache-refresh schedule for a My-Workspace dataset, a different resource than the standard import-mode schedule this operation writes.

Choose PowerBI 102 when: the dataset is DirectQuery or LiveConnection and the goal is only to view its schedule.
Choose this operation when: the dataset is a standard import-mode dataset and the goal is to change its schedule.

### PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

This reads the DirectQuery-specific schedule for a dataset in a group/workspace, a different resource, action, and scope than this operation.

Choose PowerBI 175 when: the dataset is DirectQuery or LiveConnection and lives in a group/workspace.
Choose this operation when: the dataset is a standard import-mode dataset in "My Workspace" and the goal is to change its schedule.

### PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

This writes the DirectQuery-specific schedule for a My-Workspace dataset, a different resource than the standard schedule this operation writes.

Choose PowerBI 103 when: the dataset is DirectQuery or LiveConnection.
Choose this operation when: the dataset is a standard import-mode dataset.

### PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

This writes the DirectQuery-specific schedule for a dataset in a group/workspace, a different resource and scope than this operation.

Choose PowerBI 176 when: the dataset is DirectQuery or LiveConnection in a group/workspace.
Choose this operation when: the dataset is a standard import-mode dataset in "My Workspace".

### PowerBI 110 — Datasets_GetRefreshHistory

This reads the list of PAST refresh events for a My-Workspace dataset, not the recurring schedule this operation writes.

Choose PowerBI 110 when: the goal is to see what refreshes have already run.
Choose this operation when: the goal is to change the recurring cadence for future refreshes.

### PowerBI 183 — Datasets_GetRefreshHistoryInGroup

This reads the past refresh-event history for a dataset in a group/workspace, not a recurring schedule.

Choose PowerBI 183 when: the goal is to see past refresh events for a workspace dataset.
Choose this operation when: the goal is to change a My-Workspace dataset's recurring standard schedule.

### PowerBI 111 — Datasets_RefreshDataset

This triggers a brand-new, immediate refresh right now, rather than changing the recurring schedule that governs future refreshes.

Choose PowerBI 111 when: the goal is to refresh the dataset immediately, one time.
Choose this operation when: the goal is to change the recurring cadence at which future refreshes happen.

### PowerBI 184 — Datasets_RefreshDatasetInGroup

This triggers an immediate refresh of a dataset in a group/workspace, rather than changing a recurring schedule.

Choose PowerBI 184 when: the goal is to refresh a workspace dataset immediately, one time.
Choose this operation when: the goal is to change a My-Workspace dataset's recurring standard schedule.

### PowerBI 112 — Datasets_CancelRefresh

This cancels an in-progress refresh, identified by its `refreshId`, on a My-Workspace dataset — unrelated to the recurring schedule.

Choose PowerBI 112 when: the goal is to stop a refresh that is currently running.
Choose this operation when: the goal is to change the recurring schedule.

### PowerBI 185 — Datasets_CancelRefreshInGroup

This cancels an in-progress refresh on a dataset in a group/workspace, unrelated to the recurring schedule.

Choose PowerBI 185 when: the goal is to stop a running refresh on a workspace dataset.
Choose this operation when: the goal is to change a My-Workspace dataset's recurring standard schedule.

### PowerBI 113 — Datasets_GetRefreshExecutionDetails

This reads detailed diagnostics for ONE specific refresh execution, identified by `refreshId`, not the recurring schedule this operation writes.

Choose PowerBI 113 when: the goal is to inspect one specific refresh execution's outcome.
Choose this operation when: the goal is to change the recurring standard schedule.

### PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

This reads the detailed diagnostics of one specific refresh execution for a dataset in a group/workspace, not a recurring schedule.

Choose PowerBI 186 when: the goal is to inspect one specific refresh execution's details for a workspace dataset.
Choose this operation when: the goal is to change a My-Workspace dataset's recurring standard schedule.
