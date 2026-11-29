---
plane: PowerBI
spotultra_id: "102"
operation_id: Datasets_GetDirectQueryRefreshSchedule
capability: semantic-models/dataset-refresh/get-direct-query-refresh-schedule
method: GET
path: /v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

## Commonly confused with

### PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

This reads the identical DirectQuery/LiveConnection cache-refresh schedule, but for a dataset that lives in a specific group/workspace addressed by `groupId`, rather than the caller's own "My Workspace".

Choose PowerBI 175 when: the dataset whose DirectQuery refresh schedule you need lives in a specific group/workspace.
Choose this operation when: the dataset lives in the caller's own "My Workspace".

### PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

This writes a new DirectQuery/LiveConnection refresh schedule (a frequency, or a set of days and times) for the same My-Workspace dataset, rather than only reading the current one, and requires the caller to be the dataset owner.

Choose PowerBI 103 when: the goal is to set or change a My-Workspace dataset's DirectQuery/LiveConnection refresh schedule.
Choose this operation when: the goal is only to view the current DirectQuery schedule, not change it.

### PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

This writes a new DirectQuery/LiveConnection refresh schedule for a dataset in a specific group/workspace, combining both the write action and the group scope.

Choose PowerBI 176 when: the goal is to change a DirectQuery/LiveConnection schedule on a dataset that lives in a group/workspace.
Choose this operation when: the goal is only to view the current DirectQuery schedule for a My-Workspace dataset.

### PowerBI 108 — Datasets_GetRefreshSchedule

This reads the STANDARD (import-mode) scheduled-refresh configuration — `enabled`, `days`, `times`, and notification option — for a My-Workspace dataset, a different resource than the DirectQuery-specific schedule.

Choose PowerBI 108 when: the dataset is a standard import-mode dataset and you want its scheduled-refresh configuration.
Choose this operation when: the dataset is DirectQuery or LiveConnection and you want its cache-refresh schedule instead.

### PowerBI 181 — Datasets_GetRefreshScheduleInGroup

This reads the standard import-mode refresh schedule for a dataset in a specific group/workspace, combining the standard-schedule resource with group scope.

Choose PowerBI 181 when: the dataset is a standard import-mode dataset in a specific group/workspace.
Choose this operation when: the dataset is DirectQuery or LiveConnection and lives in the caller's own "My Workspace".

### PowerBI 109 — Datasets_UpdateRefreshSchedule

This writes the standard import-mode refresh schedule for a My-Workspace dataset, a different resource entirely than the DirectQuery schedule this operation reads.

Choose PowerBI 109 when: the goal is to change a standard import-mode dataset's scheduled refresh.
Choose this operation when: the goal is to read the DirectQuery/LiveConnection cache-refresh schedule.

### PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

This writes the standard import-mode refresh schedule for a dataset in a specific group/workspace, a different resource and a different scope.

Choose PowerBI 182 when: the goal is to change a standard import-mode dataset's schedule in a group/workspace.
Choose this operation when: the goal is to read a DirectQuery dataset's cache-refresh schedule in "My Workspace".

### PowerBI 110 — Datasets_GetRefreshHistory

This reads the list of PAST refresh events (up to the last 60) for a My-Workspace dataset, not the recurring schedule configuration.

Choose PowerBI 110 when: the goal is to see what refreshes have already run on a My-Workspace dataset.
Choose this operation when: the goal is to see the recurring DirectQuery schedule, not past events.

### PowerBI 183 — Datasets_GetRefreshHistoryInGroup

This reads the past refresh-event history for a dataset in a specific group/workspace, not a recurring schedule.

Choose PowerBI 183 when: the goal is to see past refresh events for a dataset in a specific group/workspace.
Choose this operation when: the goal is to see the recurring DirectQuery cache-refresh schedule for a My-Workspace dataset.

### PowerBI 111 — Datasets_RefreshDataset

This triggers a brand-new, immediate (or enhanced) refresh of a My-Workspace dataset, rather than reading any schedule.

Choose PowerBI 111 when: the goal is to start a refresh right now.
Choose this operation when: the goal is to see the configured recurring DirectQuery schedule, not to start a refresh.

### PowerBI 184 — Datasets_RefreshDatasetInGroup

This triggers an immediate (or enhanced) refresh of a dataset in a specific group/workspace, rather than reading a schedule.

Choose PowerBI 184 when: the goal is to start a refresh right now on a dataset in a specific group/workspace.
Choose this operation when: the goal is to see the recurring DirectQuery schedule for a My-Workspace dataset.

### PowerBI 112 — Datasets_CancelRefresh

This cancels an in-progress refresh, identified by its `refreshId`, on a My-Workspace dataset — an action on a running refresh, not a schedule read.

Choose PowerBI 112 when: the goal is to stop a refresh that is currently running.
Choose this operation when: the goal is to view the DirectQuery schedule, not to act on a running refresh.

### PowerBI 185 — Datasets_CancelRefreshInGroup

This cancels an in-progress refresh on a dataset in a specific group/workspace.

Choose PowerBI 185 when: the goal is to stop a running refresh on a dataset in a specific group/workspace.
Choose this operation when: the goal is to view a My-Workspace DirectQuery dataset's schedule.

### PowerBI 113 — Datasets_GetRefreshExecutionDetails

This reads detailed diagnostics — status, extended status, per-object results, and attempts — for ONE specific refresh execution on a My-Workspace dataset, identified by `refreshId`, not the recurring schedule.

Choose PowerBI 113 when: the goal is to inspect the detailed outcome of one specific refresh execution.
Choose this operation when: the goal is to see the recurring DirectQuery schedule, not a single execution's diagnostics.

### PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

This reads the detailed diagnostics of one specific refresh execution for a dataset in a specific group/workspace.

Choose PowerBI 186 when: the goal is to inspect one specific refresh execution's details for a dataset in a specific group/workspace.
Choose this operation when: the goal is to see the recurring DirectQuery schedule for a My-Workspace dataset.
