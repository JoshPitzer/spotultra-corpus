---
plane: Fabric
spotultra_id: "169"
operation_id: Items_DeleteCopyJob
capability: data-factory/copy-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 169 — Items_DeleteCopyJob

## Use this when

- You need to remove a copy job that's no longer needed from a workspace.
- You finished a one-time data migration and want to clean up the copy job that ran it.
- You want to permanently erase a copy job so it can never be recovered, for example to satisfy a compliance or data-retention requirement.
- You're retiring an outdated copy job before replacing it with a differently configured one.
- You created a copy job by mistake or for testing and want it gone.
- You're tidying up a workspace's item list by discarding copy jobs that failed and won't be retried.
- You need to free up a copy job name so a new item can reuse it.
