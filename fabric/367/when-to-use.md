---
plane: Fabric
spotultra_id: "367"
operation_id: JobScheduler_ListItemJobInstances
capability: fabric-jobs/item-jobs/list-instances
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 367 — JobScheduler_ListItemJobInstances

## Use this when

- You want to see the run history of jobs for a specific item, such as a notebook or pipeline.
- You need to check whether recent scheduled runs of an item's job succeeded, failed, or are still in progress.
- You're reviewing which runs were triggered on a schedule versus started manually.
- You want the start and end times of an item's recent job runs to gauge how long they typically take.
- You need the failure reason for a recent failed run before deciding whether to retry it.
- You're building a monitoring view of an item's job activity over time and need to page through its full run history.
