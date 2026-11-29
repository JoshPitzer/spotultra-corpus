---
plane: Fabric
spotultra_id: "173"
operation_id: Items_ResetCopyJob
capability: data-factory/copy-job/reset
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/resetCopyJob
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 173 — Items_ResetCopyJob

## 1. Retrying a copy job after a partial failure

A CopyJob run leaves some entities in a failed or stalled state while others complete successfully. An engineer wants only the failed entities to start clean on the next run, so they call this operation with the specific `copyJobEntityId` values in `copyJobEntitiesToReset`, leaving the successful entities' state untouched.

## 2. Clearing all entity state before a full re-run

After correcting an upstream source or connection issue, a team wants the entire CopyJob to re-run from scratch. They call this operation with `resetAllCopyJobEntities` set to true so every entity in the job starts its next run without leftover state from the prior attempt.

## 3. Automated retry step in an orchestration workflow

An automation that manages Fabric CopyJobs detects a failed entity after a run and, before triggering the next attempt, calls this operation to reset that entity's tracked state as part of its recovery logic, keeping the retry isolated to the entity that actually failed.
