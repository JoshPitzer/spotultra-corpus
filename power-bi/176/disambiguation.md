---
plane: PowerBI
spotultra_id: "176"
operation_id: Datasets_UpdateDirectQueryRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/update-direct-query-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

## Commonly confused with

### PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

This writes the identical DirectQuery/LiveConnection refresh schedule, but for a dataset in the caller's own "My Workspace" rather than a specific named group/workspace.

Choose PowerBI 103 when: the dataset whose DirectQuery schedule you're changing lives in the caller's own "My Workspace".
Choose this operation when: the dataset lives in a specific group/workspace identified by `groupId`.

### PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

This only reads the current DirectQuery schedule for the same group-scoped dataset, without changing it.

Choose PowerBI 175 when: the goal is only to view the current DirectQuery schedule for a workspace dataset.
Choose this operation when: the goal is to change the workspace dataset's DirectQuery schedule.

### PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

This only reads the DirectQuery schedule, and for a dataset in "My Workspace" rather than a group/workspace.

Choose PowerBI 102 when: the goal is only to view a My-Workspace dataset's DirectQuery schedule.
Choose this operation when: the goal is to change a workspace dataset's DirectQuery schedule.

### PowerBI 108 — Datasets_GetRefreshSchedule

This reads the STANDARD (import-mode) refresh schedule for a My-Workspace dataset, a different resource and scope than this operation.

Choose PowerBI 108 when: the dataset is a standard import-mode dataset in "My Workspace" and the goal is only to view its schedule.
Choose this operation when: the dataset is DirectQuery or LiveConnection in a group/workspace and the goal is to change its schedule.

### PowerBI 181 — Datasets_GetRefreshScheduleInGroup

This reads the standard import-mode refresh schedule for a dataset in a group/workspace, a different resource than the DirectQuery schedule this operation writes.

Choose PowerBI 181 when: the dataset is a standard import-mode dataset in a group/workspace and the goal is only to view its schedule.
Choose this operation when: the dataset is DirectQuery or LiveConnection and the goal is to change its schedule.

### PowerBI 109 — Datasets_UpdateRefreshSchedule

This writes the standard import-mode refresh schedule for a My-Workspace dataset — a different resource and scope than the DirectQuery schedule this operation writes.

Choose PowerBI 109 when: the dataset is a standard import-mode dataset in "My Workspace".
Choose this operation when: the dataset is DirectQuery or LiveConnection in a group/workspace.

### PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

This writes the standard import-mode refresh schedule for a dataset in a group/workspace, a different resource than the DirectQuery schedule.

Choose PowerBI 182 when: the dataset is a standard import-mode dataset in a group/workspace.
Choose this operation when: the dataset is DirectQuery or LiveConnection.

### PowerBI 110 — Datasets_GetRefreshHistory

This reads the list of PAST refresh events for a My-Workspace dataset, not a recurring schedule.

Choose PowerBI 110 when: the goal is to see what refreshes have already run on a My-Workspace dataset.
Choose this operation when: the goal is to change the recurring DirectQuery schedule for a workspace dataset.

### PowerBI 183 — Datasets_GetRefreshHistoryInGroup

This reads the past refresh-event history for a dataset in a group/workspace, not a schedule.

Choose PowerBI 183 when: the goal is to see past refresh events for a workspace dataset.
Choose this operation when: the goal is to change the recurring DirectQuery schedule for that workspace dataset.

### PowerBI 111 — Datasets_RefreshDataset

This triggers a brand-new, immediate refresh of a My-Workspace dataset right now, rather than changing a recurring schedule.

Choose PowerBI 111 when: the goal is to refresh a My-Workspace dataset immediately, one time.
Choose this operation when: the goal is to change the recurring cadence for a workspace DirectQuery dataset.

### PowerBI 184 — Datasets_RefreshDatasetInGroup

This triggers an immediate refresh of a dataset in a group/workspace right now, rather than changing a recurring schedule.

Choose PowerBI 184 when: the goal is to refresh a workspace dataset immediately, one time.
Choose this operation when: the goal is to change the recurring DirectQuery schedule for that workspace dataset.

### PowerBI 112 — Datasets_CancelRefresh

This cancels an in-progress refresh, identified by its `refreshId`, on a My-Workspace dataset — unrelated to the recurring schedule.

Choose PowerBI 112 when: the goal is to stop a running refresh on a My-Workspace dataset.
Choose this operation when: the goal is to change the recurring DirectQuery schedule for a workspace dataset.

### PowerBI 185 — Datasets_CancelRefreshInGroup

This cancels an in-progress refresh on a dataset in a group/workspace, unrelated to the recurring schedule.

Choose PowerBI 185 when: the goal is to stop a running refresh on a workspace dataset.
Choose this operation when: the goal is to change the recurring DirectQuery schedule for that workspace dataset.

### PowerBI 113 — Datasets_GetRefreshExecutionDetails

This reads detailed diagnostics for ONE specific refresh execution on a My-Workspace dataset, not a recurring schedule.

Choose PowerBI 113 when: the goal is to inspect one specific refresh execution's outcome on a My-Workspace dataset.
Choose this operation when: the goal is to change the recurring DirectQuery schedule for a workspace dataset.

### PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

This reads the detailed diagnostics of one specific refresh execution for a dataset in a group/workspace, not a schedule.

Choose PowerBI 186 when: the goal is to inspect one specific refresh execution's details for a workspace dataset.
Choose this operation when: the goal is to change the recurring DirectQuery schedule for that workspace dataset.
