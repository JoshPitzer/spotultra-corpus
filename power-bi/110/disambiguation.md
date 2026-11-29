---
plane: PowerBI
spotultra_id: "110"
operation_id: Datasets_GetRefreshHistory
capability: semantic-models/dataset-refresh/get-refresh-history
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshes
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 110 — Datasets_GetRefreshHistory

## Commonly confused with

### PowerBI 183 — Datasets_GetRefreshHistoryInGroup

This reads the identical past refresh-event history, but for a dataset that lives in a specific group/workspace addressed by `groupId`, rather than the caller's own "My Workspace"; the documentation for the group-scoped call additionally states the caller must have Write permissions on the dataset.

Choose PowerBI 183 when: the dataset whose refresh history you need lives in a specific group/workspace.
Choose this operation when: the dataset lives in the caller's own "My Workspace".

### PowerBI 111 — Datasets_RefreshDataset

This triggers a brand-new refresh right now on a My-Workspace dataset, rather than reading the history of refreshes that already happened.

Choose PowerBI 111 when: the goal is to start a refresh immediately.
Choose this operation when: the goal is to see what refreshes have already run and how they turned out.

### PowerBI 184 — Datasets_RefreshDatasetInGroup

This triggers a brand-new refresh right now on a dataset in a group/workspace, rather than reading past refresh events.

Choose PowerBI 184 when: the goal is to start a refresh immediately on a workspace dataset.
Choose this operation when: the goal is to see past refresh events for a My-Workspace dataset.

### PowerBI 112 — Datasets_CancelRefresh

This cancels a refresh that is currently in progress on a My-Workspace dataset, identified by its `refreshId` — an action on a live refresh, not a look at past ones.

Choose PowerBI 112 when: the goal is to stop a refresh that is currently running.
Choose this operation when: the goal is to review past refresh outcomes, not act on a running one.

### PowerBI 185 — Datasets_CancelRefreshInGroup

This cancels an in-progress refresh on a dataset in a group/workspace, an action rather than a history read.

Choose PowerBI 185 when: the goal is to stop a running refresh on a workspace dataset.
Choose this operation when: the goal is to review past refresh history for a My-Workspace dataset.

### PowerBI 113 — Datasets_GetRefreshExecutionDetails

This reads detailed diagnostics of ONE specific past or in-progress refresh execution, identified by `refreshId`, rather than the full list of refresh events this operation returns.

Choose PowerBI 113 when: the goal is deep diagnostic detail on one already-identified refresh.
Choose this operation when: the goal is the list of recent refresh events, to find or compare them in the first place.

### PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

This reads the detailed diagnostics of one specific refresh execution for a dataset in a group/workspace, not the full history list.

Choose PowerBI 186 when: the goal is deep diagnostic detail on one specific workspace refresh.
Choose this operation when: the goal is the list of recent refresh events for a My-Workspace dataset.

### PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

This reads the recurring DirectQuery/LiveConnection cache-refresh schedule for a My-Workspace dataset, not a log of past refresh events.

Choose PowerBI 102 when: the goal is to see the configured refresh cadence.
Choose this operation when: the goal is to see what refreshes have already happened.

### PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

This reads the recurring DirectQuery schedule for a dataset in a group/workspace, not a log of past events.

Choose PowerBI 175 when: the goal is to see the configured DirectQuery refresh cadence for a workspace dataset.
Choose this operation when: the goal is to see past refresh events for a My-Workspace dataset.

### PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

This writes the recurring DirectQuery schedule for a My-Workspace dataset, not a log of past events.

Choose PowerBI 103 when: the goal is to change the configured DirectQuery refresh cadence.
Choose this operation when: the goal is to see what refreshes have already happened.

### PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

This writes the recurring DirectQuery schedule for a dataset in a group/workspace, not a log of past events.

Choose PowerBI 176 when: the goal is to change the DirectQuery refresh cadence for a workspace dataset.
Choose this operation when: the goal is to see past refresh events for a My-Workspace dataset.

### PowerBI 108 — Datasets_GetRefreshSchedule

This reads the recurring standard import-mode refresh schedule for a My-Workspace dataset, not a log of past refresh events.

Choose PowerBI 108 when: the goal is to see the configured scheduled-refresh setting.
Choose this operation when: the goal is to see what refreshes have already happened.

### PowerBI 181 — Datasets_GetRefreshScheduleInGroup

This reads the recurring standard refresh schedule for a dataset in a group/workspace, not a log of past events.

Choose PowerBI 181 when: the goal is to see the configured scheduled-refresh setting for a workspace dataset.
Choose this operation when: the goal is to see past refresh events for a My-Workspace dataset.

### PowerBI 109 — Datasets_UpdateRefreshSchedule

This writes the recurring standard refresh schedule for a My-Workspace dataset, not a log of past events.

Choose PowerBI 109 when: the goal is to change the configured scheduled-refresh setting.
Choose this operation when: the goal is to see what refreshes have already happened.

### PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

This writes the recurring standard refresh schedule for a dataset in a group/workspace, not a log of past events.

Choose PowerBI 182 when: the goal is to change the scheduled-refresh setting for a workspace dataset.
Choose this operation when: the goal is to see past refresh events for a My-Workspace dataset.
