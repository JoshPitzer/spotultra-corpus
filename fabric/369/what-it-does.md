---
plane: Fabric
spotultra_id: "369"
operation_id: JobScheduler_CancelItemJobInstance
capability: fabric-jobs/item-jobs/cancel-instance
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}/cancel
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: Notebook: a cancelled run can end as `Completed`. On Spark and in plain Python, find its session with fabric/516, the one whose `jobInstanceId` is the ID of the run: the cancel stopped the run only if `cancellationReason` is "User cancelled the Spark session". Copy job: a cancelled copy can leave empty tables and unused files; check the destination.
---

# Fabric 369 — JobScheduler_CancelItemJobInstance

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}/cancel` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation cancels an item's job instance that is currently running or otherwise not yet complete, identified by the workspace ID, item ID, and job instance ID. It's a stop request against one specific run in progress, not a way to remove or query the run's history.

Cancellation is accepted and processed asynchronously: the call itself only confirms that cancellation has begun, not that the run has already stopped.

## What it returns or changes

This changes tenant state: it requests that the specified job instance stop running. A successful call returns a 202 Accepted with a `Location` header pointing to the job instance resource and a `Retry-After` header indicating how long to wait before checking whether the cancellation has taken effect. There is no response body.

Follow the same job instance with `fabric/368`. `Cancelled` confirms cancellation. Keep polling while the status is `NotStarted` or `InProgress`. If the job reaches `Failed` or `Deduped`, the cancellation did not succeed.

`Completed` decides nothing: the run can have ended before the request took effect, but a cancelled notebook run can also end as `Completed`. For a notebook on Spark or in plain Python, read the run's session with `fabric/516`, the one whose `jobInstanceId` is the ID of the run: `cancellationReason` is `User cancelled the Spark session` when the run was stopped. On Spark it has another text when the run ended by itself or failed.

## Who can call it and at what scope

The effect is scoped to the specific item the caller has access to, not tenant-wide: the caller needs the appropriate delegated Item execute scope for that item. Required delegated scopes are Item.Execute.All (generic) or the item-type-specific equivalent such as Notebook.Execute.All. Supported identities are user, service principal, and managed identity.

## Limitations

Only applies to a job instance that has not already finished. The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how long to wait before retrying. Common errors: `InsufficientPrivileges` — the caller lacks sufficient permissions to cancel the job instance; `ItemNotFound` — the requested item ID was not found; `JobAlreadyCompleted` — the cancellation cannot be processed because the job instance run has already completed.
