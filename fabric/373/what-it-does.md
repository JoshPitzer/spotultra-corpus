---
plane: Fabric
spotultra_id: "373"
operation_id: JobScheduler_DeleteItemSchedule
capability: fabric-items/job-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 373 — JobScheduler_DeleteItemSchedule

## Operation

DELETE `/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently removes one specific schedule from an item's job scheduler, identified by its schedule id. Once deleted, the job will no longer run automatically on that schedule's timing; only the named schedule is affected, and any other schedules on the same item or job type are untouched.

## What it returns or changes

On success the schedule is removed and the response body is empty; the operation returns only a 200 status confirming the deletion. This is a write operation: it removes tenant state (the schedule) but returns no representation of the deleted resource.

## Who can call it and at what scope

The effect is scoped to the caller's request: the caller must hold the delegated scope `Item.ReadWrite.All` (or the item-type-specific equivalent, for example `Notebook.ReadWrite.All`), and must have write access to the specific item named in the path. Only the one schedule identified by `scheduleId` on the one item is deleted; this is not a tenant-wide action. Both users and service principals or managed identities are supported callers.

## Limitations

None stated beyond the standard `429` rate-limit response with a `Retry-After` header.
