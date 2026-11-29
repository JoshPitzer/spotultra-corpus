---
plane: PowerBI
spotultra_id: "186"
operation_id: Datasets_GetRefreshExecutionDetailsInGroup
capability: semantic-models/dataset-refresh/get-refresh-execution-details
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

## Commonly confused with

### PowerBI 113 — Datasets_GetRefreshExecutionDetails

This reads the identical kind of detailed refresh diagnostics, but for a dataset in the caller's own "My Workspace" rather than a specific named group/workspace.

Choose PowerBI 113 when: the dataset whose refresh execution you need to inspect lives in the caller's own "My Workspace".
Choose this operation when: the dataset lives in a specific group/workspace identified by `groupId`.

### PowerBI 183 — Datasets_GetRefreshHistoryInGroup

This reads the LIST of past refresh events for a dataset in a group/workspace, each as a summary entry, rather than the deep diagnostics of ONE specific refresh this operation returns.

Choose PowerBI 183 when: the goal is to see the list of recent refresh events, to find or compare them.
Choose this operation when: the goal is deep diagnostic detail on one already-identified refresh.

### PowerBI 110 — Datasets_GetRefreshHistory

This reads the list of past refresh events for a My-Workspace dataset, not the deep diagnostics of one specific refresh.

Choose PowerBI 110 when: the goal is to see the list of recent refreshes for a My-Workspace dataset.
Choose this operation when: the goal is deep diagnostic detail on one specific workspace refresh.

### PowerBI 184 — Datasets_RefreshDatasetInGroup

This triggers a brand-new refresh on a dataset in a group/workspace, rather than reading the diagnostics of one already triggered.

Choose PowerBI 184 when: the goal is to start a new refresh.
Choose this operation when: the goal is to check on a refresh that's already running or finished.

### PowerBI 111 — Datasets_RefreshDataset

This triggers a brand-new refresh on a My-Workspace dataset, rather than reading diagnostics of one already triggered.

Choose PowerBI 111 when: the goal is to start a new refresh on a My-Workspace dataset.
Choose this operation when: the goal is to check on a workspace refresh that's already running or finished.

### PowerBI 185 — Datasets_CancelRefreshInGroup

This cancels an in-progress refresh on a dataset in a group/workspace — an action, rather than reading that refresh's diagnostic details.

Choose PowerBI 185 when: the goal is to stop the refresh.
Choose this operation when: the goal is to inspect the refresh's status and details, not to stop it.

### PowerBI 112 — Datasets_CancelRefresh

This cancels an in-progress refresh on a My-Workspace dataset, an action rather than a diagnostics read.

Choose PowerBI 112 when: the goal is to stop a refresh currently running on a My-Workspace dataset.
Choose this operation when: the goal is to inspect a workspace refresh's status and details.

### PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

This reads the recurring DirectQuery/LiveConnection cache-refresh schedule for a My-Workspace dataset, not the diagnostics of one specific refresh execution.

Choose PowerBI 102 when: the goal is to see the configured recurring cadence.
Choose this operation when: the goal is to inspect one specific workspace refresh execution's outcome.

### PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

This reads the recurring DirectQuery schedule for a dataset in a group/workspace, not one refresh's diagnostics.

Choose PowerBI 175 when: the goal is to see the configured DirectQuery refresh cadence.
Choose this operation when: the goal is to inspect one specific refresh execution.

### PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

This changes the recurring DirectQuery schedule for a My-Workspace dataset, not the diagnostics of one refresh execution.

Choose PowerBI 103 when: the goal is to change future automatic refresh cadence.
Choose this operation when: the goal is to inspect one specific workspace refresh execution's outcome.

### PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

This changes the recurring DirectQuery schedule for a dataset in a group/workspace, not one refresh's diagnostics.

Choose PowerBI 176 when: the goal is to change the recurring cadence for a workspace dataset.
Choose this operation when: the goal is to inspect one specific refresh execution.

### PowerBI 108 — Datasets_GetRefreshSchedule

This reads the recurring standard import-mode refresh schedule for a My-Workspace dataset, not the diagnostics of one refresh execution.

Choose PowerBI 108 when: the goal is to see the configured scheduled-refresh setting.
Choose this operation when: the goal is to inspect one specific workspace refresh execution's outcome.

### PowerBI 181 — Datasets_GetRefreshScheduleInGroup

This reads the recurring standard refresh schedule for a dataset in a group/workspace, not one refresh's diagnostics.

Choose PowerBI 181 when: the goal is to see the configured scheduled-refresh setting for a workspace dataset.
Choose this operation when: the goal is to inspect one specific refresh execution.

### PowerBI 109 — Datasets_UpdateRefreshSchedule

This changes the recurring standard refresh schedule for a My-Workspace dataset, not the diagnostics of one refresh execution.

Choose PowerBI 109 when: the goal is to change when future automatic refreshes happen.
Choose this operation when: the goal is to inspect one specific workspace refresh execution's outcome.

### PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

This changes the recurring standard refresh schedule for a dataset in a group/workspace, not one refresh's diagnostics.

Choose PowerBI 182 when: the goal is to change the recurring schedule for a workspace dataset.
Choose this operation when: the goal is to inspect one specific refresh execution.
