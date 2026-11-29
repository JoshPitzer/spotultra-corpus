---
plane: PowerBI
spotultra_id: "175"
operation_id: Datasets_GetDirectQueryRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/get-direct-query-refresh-schedule
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

## Commonly confused with

### PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

This reads the identical DirectQuery/LiveConnection cache-refresh schedule, but for a dataset in the caller's own "My Workspace" rather than a specific named group/workspace.

Choose PowerBI 102 when: the dataset whose DirectQuery refresh schedule you need lives in the caller's own "My Workspace".
Choose this operation when: the dataset lives in a specific group/workspace identified by `groupId`.

### PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

This writes a new DirectQuery/LiveConnection refresh schedule for a My-Workspace dataset, rather than only reading one, and requires the caller to be the dataset owner.

Choose PowerBI 103 when: the goal is to change a DirectQuery schedule on a My-Workspace dataset.
Choose this operation when: the goal is only to view the current DirectQuery schedule for a dataset in a specific group/workspace.

### PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

This writes a new DirectQuery/LiveConnection refresh schedule for the same group-scoped dataset, rather than only reading the current one.

Choose PowerBI 176 when: the goal is to change a DirectQuery schedule on a dataset that lives in a group/workspace.
Choose this operation when: the goal is only to view the current DirectQuery schedule, not change it.

### PowerBI 108 — Datasets_GetRefreshSchedule

This reads the STANDARD (import-mode) scheduled-refresh configuration for a My-Workspace dataset, a different resource than the DirectQuery-specific schedule, and a different scope.

Choose PowerBI 108 when: the dataset is a standard import-mode dataset in the caller's own "My Workspace".
Choose this operation when: the dataset is DirectQuery or LiveConnection and lives in a specific group/workspace.

### PowerBI 181 — Datasets_GetRefreshScheduleInGroup

This reads the standard import-mode refresh schedule for a dataset in a group/workspace, a different resource than the DirectQuery-specific schedule this operation reads.

Choose PowerBI 181 when: the dataset is a standard import-mode dataset in a specific group/workspace.
Choose this operation when: the dataset is DirectQuery or LiveConnection.

### PowerBI 109 — Datasets_UpdateRefreshSchedule

This writes the standard import-mode refresh schedule for a My-Workspace dataset, a different resource and a different scope than what this operation reads.

Choose PowerBI 109 when: the goal is to change a standard import-mode dataset's schedule in "My Workspace".
Choose this operation when: the goal is to read a DirectQuery dataset's cache-refresh schedule in a specific group/workspace.

### PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

This writes the standard import-mode refresh schedule for a dataset in a group/workspace, a different resource than the DirectQuery schedule.

Choose PowerBI 182 when: the goal is to change a standard import-mode dataset's schedule in a group/workspace.
Choose this operation when: the goal is to read a DirectQuery dataset's cache-refresh schedule.

### PowerBI 110 — Datasets_GetRefreshHistory

This reads the list of PAST refresh events for a My-Workspace dataset, not a recurring schedule.

Choose PowerBI 110 when: the goal is to see what refreshes have already run on a My-Workspace dataset.
Choose this operation when: the goal is to see the recurring DirectQuery schedule for a workspace dataset, not past events.

### PowerBI 183 — Datasets_GetRefreshHistoryInGroup

This reads the past refresh-event history for a dataset in a specific group/workspace, not a recurring schedule.

Choose PowerBI 183 when: the goal is to see past refresh events for a dataset in a group/workspace.
Choose this operation when: the goal is to see the recurring DirectQuery cache-refresh schedule.

### PowerBI 111 — Datasets_RefreshDataset

This triggers a brand-new, immediate (or enhanced) refresh of a My-Workspace dataset, rather than reading any schedule.

Choose PowerBI 111 when: the goal is to start a refresh right now on a My-Workspace dataset.
Choose this operation when: the goal is to see the configured recurring DirectQuery schedule for a workspace dataset.

### PowerBI 184 — Datasets_RefreshDatasetInGroup

This triggers an immediate (or enhanced) refresh of a dataset in a specific group/workspace, rather than reading a schedule.

Choose PowerBI 184 when: the goal is to start a refresh right now on a dataset in a group/workspace.
Choose this operation when: the goal is to see the recurring DirectQuery schedule, not to start a refresh.

### PowerBI 112 — Datasets_CancelRefresh

This cancels an in-progress refresh, identified by its `refreshId`, on a My-Workspace dataset — an action on a running refresh, not a schedule read.

Choose PowerBI 112 when: the goal is to stop a refresh currently running on a My-Workspace dataset.
Choose this operation when: the goal is to view a workspace dataset's DirectQuery schedule.

### PowerBI 185 — Datasets_CancelRefreshInGroup

This cancels an in-progress refresh on a dataset in a specific group/workspace, an action on a running refresh rather than a schedule read.

Choose PowerBI 185 when: the goal is to stop a running refresh on a dataset in a group/workspace.
Choose this operation when: the goal is to view the DirectQuery schedule, not act on a running refresh.

### PowerBI 113 — Datasets_GetRefreshExecutionDetails

This reads detailed diagnostics for ONE specific refresh execution on a My-Workspace dataset, identified by `refreshId`, not a recurring schedule.

Choose PowerBI 113 when: the goal is to inspect one specific refresh execution's outcome on a My-Workspace dataset.
Choose this operation when: the goal is to see the recurring DirectQuery schedule for a workspace dataset.

### PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

This reads the detailed diagnostics of one specific refresh execution for a dataset in a specific group/workspace, not the recurring schedule.

Choose PowerBI 186 when: the goal is to inspect one specific refresh execution's details for a dataset in a group/workspace.
Choose this operation when: the goal is to see the recurring DirectQuery cache-refresh schedule.
