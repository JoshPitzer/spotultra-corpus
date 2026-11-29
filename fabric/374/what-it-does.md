---
plane: Fabric
spotultra_id: "374"
operation_id: JobScheduler_GetItemSchedule
capability: fabric-items/job-schedules/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 374 — JobScheduler_GetItemSchedule

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full details of one specific schedule on an item, identified by its schedule id. It is the way to look up exactly how a single known schedule is configured — its recurrence pattern, timing, enabled state, and any execution data — without pulling the entire list of schedules on the item.

## What it returns or changes

The response is the `ItemSchedule` object: the schedule's `id`, `enabled` flag, `createdDateTime`, `configuration` (the recurrence type — Cron, Daily, Weekly, or Monthly — along with its start/end time, time zone, and type-specific fields such as interval, times, or weekdays), an optional `executionData` object with job-type-specific fixed data, and `owner` (the principal that created or last modified it). This is a read-only operation: it changes nothing in the tenant.

## Who can call it and at what scope

Results are scoped to the caller: the caller must hold the required delegated scope for the item — either the generic `Item.Read.All` or `Item.ReadWrite.All`, or the item-type-specific equivalent (for example `Notebook.Read.All`) — and must have access to the item itself. It is not a tenant-wide lookup; it returns only the one schedule named by `scheduleId` on the one item. Both users and service principals or managed identities are supported callers.

## Limitations

None stated beyond the standard `429` rate-limit response with a `Retry-After` header.
