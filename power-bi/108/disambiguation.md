---
plane: PowerBI
spotultra_id: "108"
operation_id: Datasets_GetRefreshSchedule
capability: semantic-models/dataset-refresh/get-refresh-schedule
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 108 — Datasets_GetRefreshSchedule

## Commonly confused with

### PowerBI 181 — Datasets_GetRefreshScheduleInGroup

This reads the identical standard import-mode refresh schedule, but for a dataset that lives in a specific group/workspace addressed by `groupId`, rather than the caller's own "My Workspace".

Choose PowerBI 181 when: the dataset whose refresh schedule you need lives in a specific group/workspace.
Choose this operation when: the dataset lives in the caller's own "My Workspace".

### PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

This reads the DIRECTQUERY/LiveConnection-specific cache-refresh schedule for a My-Workspace dataset, a different resource than the standard import-mode schedule this operation reads.

Choose PowerBI 102 when: the dataset is DirectQuery or LiveConnection and you want its cache-refresh schedule.
Choose this operation when: the dataset is a standard import-mode dataset and you want its scheduled-refresh configuration.

### PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

This reads the DirectQuery-specific schedule for a dataset in a group/workspace, a different resource and a different scope than this operation.

Choose PowerBI 175 when: the dataset is DirectQuery or LiveConnection and lives in a group/workspace.
Choose this operation when: the dataset is a standard import-mode dataset in "My Workspace".

### PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

This writes the DirectQuery-specific schedule for a My-Workspace dataset, a different resource and a different action than this operation.

Choose PowerBI 103 when: the dataset is DirectQuery or LiveConnection and the goal is to change its schedule.
Choose this operation when: the dataset is a standard import-mode dataset and the goal is only to view its schedule.

### PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

This writes the DirectQuery-specific schedule for a dataset in a group/workspace, a different resource, action, and scope than this operation.

Choose PowerBI 176 when: the dataset is DirectQuery or LiveConnection in a group/workspace and the goal is to change its schedule.
Choose this operation when: the dataset is a standard import-mode dataset in "My Workspace" and the goal is only to view its schedule.

### PowerBI 109 — Datasets_UpdateRefreshSchedule

This writes THIS SAME standard import-mode schedule for the same My-Workspace dataset, rather than only reading it, and requires the caller to be the dataset owner.

Choose PowerBI 109 when: the goal is to enable, disable, or reschedule the My-Workspace dataset's standard refresh.
Choose this operation when: the goal is only to view the current standard refresh schedule, not change it.

### PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

This writes the standard import-mode schedule for a dataset in a group/workspace, rather than reading a My-Workspace dataset's schedule.

Choose PowerBI 182 when: the goal is to change a standard refresh schedule for a dataset in a group/workspace.
Choose this operation when: the goal is only to view the current standard schedule for a My-Workspace dataset.

### PowerBI 110 — Datasets_GetRefreshHistory

This reads the list of PAST refresh EVENTS for a My-Workspace dataset, not the recurring schedule configuration this operation reads.

Choose PowerBI 110 when: the goal is to see what refreshes have already run and their outcomes.
Choose this operation when: the goal is to see the recurring schedule that governs future refreshes.

### PowerBI 183 — Datasets_GetRefreshHistoryInGroup

This reads the past refresh-event history for a dataset in a group/workspace, not a recurring schedule.

Choose PowerBI 183 when: the goal is to see past refresh events for a dataset in a group/workspace.
Choose this operation when: the goal is to see the recurring standard schedule for a My-Workspace dataset.

### PowerBI 111 — Datasets_RefreshDataset

This triggers a brand-new, immediate (or enhanced) refresh of a My-Workspace dataset right now, rather than reading the recurring schedule.

Choose PowerBI 111 when: the goal is to refresh the dataset immediately, one time.
Choose this operation when: the goal is to see the recurring schedule, not to start a refresh.

### PowerBI 184 — Datasets_RefreshDatasetInGroup

This triggers an immediate refresh of a dataset in a group/workspace, rather than reading a schedule.

Choose PowerBI 184 when: the goal is to refresh a workspace dataset immediately, one time.
Choose this operation when: the goal is to see the recurring standard schedule for a My-Workspace dataset.

### PowerBI 112 — Datasets_CancelRefresh

This cancels an in-progress refresh, identified by its `refreshId`, on a My-Workspace dataset — unrelated to the recurring schedule.

Choose PowerBI 112 when: the goal is to stop a refresh that is currently running.
Choose this operation when: the goal is to view the recurring schedule, not act on a running refresh.

### PowerBI 185 — Datasets_CancelRefreshInGroup

This cancels an in-progress refresh on a dataset in a group/workspace, unrelated to the recurring schedule.

Choose PowerBI 185 when: the goal is to stop a running refresh on a workspace dataset.
Choose this operation when: the goal is to view the recurring standard schedule for a My-Workspace dataset.

### PowerBI 113 — Datasets_GetRefreshExecutionDetails

This reads detailed diagnostics for ONE specific refresh execution, identified by `refreshId`, not the recurring schedule this operation reads.

Choose PowerBI 113 when: the goal is to inspect one specific refresh execution's outcome.
Choose this operation when: the goal is to see the recurring schedule that governs future refreshes.

### PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

This reads the detailed diagnostics of one specific refresh execution for a dataset in a group/workspace, not a recurring schedule.

Choose PowerBI 186 when: the goal is to inspect one specific refresh execution's details for a workspace dataset.
Choose this operation when: the goal is to see the recurring standard schedule for a My-Workspace dataset.
