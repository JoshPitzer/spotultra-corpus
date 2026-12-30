---
plane: Fabric
spotultra_id: "368"
operation_id: JobScheduler_GetItemJobInstance
capability: fabric-jobs/item-jobs/get-instance
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: Notebook: the exit value is not in this reply; fabric/514 returns it. Pipeline: for the activities of the run and the error of each, use fabric/928 with the same job instance ID. For a failed run, an empty list means that Fabric refused it before its first activity. Dataflow: `failureReason.requestId` changes with each reading; the job instance ID and `rootActivityId` name the run. Why a Spark run failed is in its driver log: fabric/929 for a notebook, 930 for a Spark job definition. For table maintenance it may be in that of fabric/931.
---

# Fabric 368 — JobScheduler_GetItemJobInstance

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the details of one specific job run instance for an item, identified by the workspace ID, the item ID, and the job instance ID. It's used to check the current state of a single, already-known job run — for example, one just started with an on-demand trigger — rather than browsing the item's run history.

The response can include a `Retry-After` header suggesting how long to wait before checking the job instance's status again, useful for polling a run that is still in progress.

## What it returns or changes

The response is a single `ItemJobInstance` object containing `id`, `itemId`, `jobType`, `invokeType` (`Scheduled` or `Manual`), `status` (`NotStarted`, `InProgress`, `Completed`, `Failed`, `Cancelled`, or `Deduped`), `rootActivityId`, `startTimeUtc`, `endTimeUtc`, and `failureReason` when the run failed.

## Who can call it and at what scope

Results are scoped to the specific item the caller has access to, not tenant-wide: the caller needs the appropriate delegated Item scope for that item. Required delegated scopes are Item.ReadWrite.All or Item.Read.All (generic), or the item-type-specific equivalents such as Notebook.ReadWrite.All or Notebook.Read.All. Supported identities are user, service principal, and managed identity.

## Limitations

None stated beyond the standard rate limit: a 429 response includes a `Retry-After` header indicating how long to wait before retrying. Common errors: `InsufficientPrivileges` — the caller lacks sufficient permissions to access the item; `ItemNotFound` — the requested item ID was not found.
