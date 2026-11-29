---
plane: Fabric
spotultra_id: "368"
operation_id: JobScheduler_GetItemJobInstance
capability: fabric-jobs/item-jobs/get-instance
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 368 — JobScheduler_GetItemJobInstance

## 1. Polling a just-triggered job run until it finishes

After starting an on-demand job run and receiving its job instance ID, an automation script needs to know when the run finishes. Repeatedly getting that job instance's status, honoring the suggested `Retry-After` delay between checks, tells the script when the run reaches a terminal status.

## 2. Confirming a specific run's outcome for an audit

A compliance reviewer has the ID of a particular job run that needs to be verified as having completed successfully on a given date. Getting that job instance returns its exact `status`, `startTimeUtc`, and `endTimeUtc` for the audit record.

## 3. Diagnosing why one particular run failed

A support engineer investigating a user's report about a failed run already has that run's job instance ID from a notification or log. Getting the job instance returns the `failureReason` for that specific run, without needing to search through the item's broader run history.
