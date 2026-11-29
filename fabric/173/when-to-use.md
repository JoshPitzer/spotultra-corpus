---
plane: Fabric
spotultra_id: "173"
operation_id: Items_ResetCopyJob
capability: data-factory/copy-job/reset
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/resetCopyJob
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 173 — Items_ResetCopyJob

## Use this when

- You need to re-run a CopyJob's entities from scratch after a failed or interrupted run, without deleting and recreating the item.
- You want to clear stuck or failed run state for every entity in a CopyJob in a single call.
- You only need to reset a specific subset of entities within a CopyJob while leaving the tracked state of the others untouched.
- You're troubleshooting a CopyJob where particular entities failed and you need those entities returned to a clean state before retrying.
- You've fixed an upstream data or connection issue and now need the CopyJob's tracked progress cleared so the next run starts cleanly.
- You're building an automated retry step that resets one or more named CopyJob entities before resubmitting the job.
